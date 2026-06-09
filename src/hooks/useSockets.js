import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

export const socket = io(BACKEND_URL, {
  transports: ['websocket'],
  autoConnect: false
});

export const useSockets = (tabAsesoria, usuarioReal, salaId = 'sala_chat_general') => {
  const [chatMensajes, setChatMensajes] = useState([]);
  const [nuevoMensaje, setNuevoMensaje] = useState('');
  const [estaEscribiendo, setEstaEscribiendo] = useState(false);
  const [usuarioEscribiendo, setUsuarioEscribiendo] = useState(null);
  
  const chatEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    if (!usuarioReal) return;

    if (!socket.connected) {
      socket.auth = { token: localStorage.getItem('ecoLedger_token') };
      socket.connect();
    }

    if (tabAsesoria === 'chat' && salaId) {
      socket.emit('unirse-sala-chat', salaId);
      
      // FETCH USANDO LA VARIABLE DE ENTORNO
      fetch(`${BACKEND_URL}/api/conversations/${salaId}/messages`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('ecoLedger_token')}` }
      })
      .then(res => res.json())
      .then(data => setChatMensajes(Array.isArray(data) ? data : []))
      .catch(err => console.error("Error al sincronizar historial:", err));
    }

    const escucharMensaje = (data) => {
      if (data.id_conversacion === salaId) {
        setChatMensajes(prev => prev.some(msg => msg.id === data.id) ? prev : [...prev, data]);
        // AUTOMATIZACIÓN: Si recibimos un mensaje teniendo el chat abierto, avisamos al servidor que lo leímos
        socket.emit('marcar-leido', { id_mensaje: data.id, sala: salaId });
      }
    };

    const escucharLeido = (data) => {
        // Actualizamos nuestro array local cuando el otro usuario lee nuestro mensaje
        setChatMensajes(prev => prev.map(msg => 
            msg.id === data.id_mensaje ? { ...msg, estado: 'leido' } : msg
        ));
    };

    const manejarTyping = (data) => {
      setUsuarioEscribiendo(data.nombre);
      setEstaEscribiendo(true);
    };

    const manejarStopTyping = () => {
      setEstaEscribiendo(false);
      setUsuarioEscribiendo(null);
    };

    socket.on('recibir-mensaje', escucharMensaje);
    socket.on('mensaje-leido', escucharLeido);
    socket.on('typing', manejarTyping);
    socket.on('stop-typing', manejarStopTyping);

    return () => {
      socket.off('recibir-mensaje', escucharMensaje);
      socket.off('mensaje-leido', escucharLeido);
      socket.off('typing', manejarTyping);
      socket.off('stop-typing', manejarStopTyping);
    };
  }, [tabAsesoria, usuarioReal, salaId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMensajes, estaEscribiendo]);

  const manejarKeyUpInput = () => {
    socket.emit('typing', { id_conversacion: salaId });
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit('stop-typing', { id_conversacion: salaId });
    }, 2000);
  };

  const enviarMensajeChatReal = () => {
    if (!nuevoMensaje.trim() || !usuarioReal) return;

    const msgPayload = {
      sala: salaId,
      texto: nuevoMensaje
    };
    
    // UI OPTIMISTA: Creamos el mensaje en estado 'enviando' localmente
    const tempId = 'opt_' + Math.random().toString(36).substr(2, 9);
    const localMsg = {
      id: tempId,
      id_conversacion: salaId,
      emisor: usuarioReal.rol === 'admin' ? 'admin' : 'cliente',
      nombre: usuarioReal.nombre_completo,
      texto: nuevoMensaje,
      fecha_hora: new Date().toISOString(),
      estado: 'enviando' 
    };
    
    setChatMensajes(prev => [...prev, localMsg]);
    setNuevoMensaje('');
    socket.emit('stop-typing', { id_conversacion: salaId });

    // EL ACUSE DE RECIBO: Emitimos y esperamos el Callback de PostgreSQL
    socket.emit('enviar-mensaje', msgPayload, (respuesta) => {
        if (respuesta && respuesta.exito) {
            // Sustituimos el temporal por el real de la BD
            setChatMensajes(prev => prev.map(msg => 
                msg.id === tempId ? { ...respuesta.msg, estado: 'entregado' } : msg
            ));
        } else {
            // Marcamos visualmente el fallo de red
            setChatMensajes(prev => prev.map(msg => 
                msg.id === tempId ? { ...msg, estado: 'error' } : msg
            ));
        }
    });
  };

  return { 
    chatMensajes, nuevoMensaje, setNuevoMensaje, enviarMensajeChatReal, 
    chatEndRef, manejarKeyUpInput, estaEscribiendo, usuarioEscribiendo 
  };
};