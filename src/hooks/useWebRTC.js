import { useState, useEffect, useRef } from 'react';
import { socket } from './useSockets';

export const useWebRTC = (tabAsesoria, usuarioReal, salaId = 'sala_video_general') => {
  const [hayVideoRemoto, setHayVideoRemoto] = useState(false);
  const [microfonoActivado, setMicrofonoActivado] = useState(true);
  const [camaraActivada, setCamaraActivada] = useState(true);
  
  // CORRECCIÓN: Ampliación de la máquina de estados
  const [llamadaEstado, setLlamadaEstado] = useState('IDLE'); // IDLE, INCOMING, CALLING, CONNECTED
  const [llamadaEntranteData, setLlamadaEntranteData] = useState(null);

  const videoWebcamLocalRef = useRef(null);
  const videoRemotoRef = useRef(null);
  const peerConnectionRef = useRef(null);
  const streamLocalRef = useRef(null);
  const pantallaStreamRef = useRef(null);

  const inicializarDispositivos = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    streamLocalRef.current = stream;
    if (videoWebcamLocalRef.current) videoWebcamLocalRef.current.srcObject = stream;
    return stream;
  };

  // Escucha global de llamadas (independiente de si la pestaña está activa)
  useEffect(() => {
    if (!usuarioReal) return;
    if (!socket.connected) socket.connect();

    const recibirLlamada = (data) => {
        setLlamadaEstado('INCOMING');
        setLlamadaEntranteData(data);
    };

    socket.on('call-request', recibirLlamada);
    
    return () => {
        socket.off('call-request', recibirLlamada);
    };
  }, [usuarioReal]);

  const contestarLlamada = () => {
      socket.emit('call-accepted', { sala_id: llamadaEntranteData.sala_id });
      setLlamadaEstado('CONNECTED');
  };

  const rechazarLlamada = () => {
      socket.emit('call-rejected', { sala_id: llamadaEntranteData.sala_id });
      setLlamadaEstado('IDLE');
      setLlamadaEntranteData(null);
  };

  const realizarLlamadaInmediata = (idDestinatario) => {
    setLlamadaEstado('CALLING');
    socket.emit('call-request', { id_destino: idDestinatario, sala_id: salaId });
  };

  useEffect(() => {
    if (tabAsesoria === 'videollamada' && usuarioReal && (llamadaEstado === 'CONNECTED' || llamadaEstado === 'CALLING')) {
      socket.emit('unirse-sala-video', salaId);

      const setupPeerConnection = async () => {
        const stream = await inicializarDispositivos();
        const pc = new RTCPeerConnection({
          iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
        });
        peerConnectionRef.current = pc;

        stream.getTracks().forEach(track => pc.addTrack(track, stream));

        pc.ontrack = (event) => {
          if (videoRemotoRef.current) {
            videoRemotoRef.current.srcObject = event.streams[0];
            setHayVideoRemoto(true);
            setLlamadaEstado('CONNECTED');
          }
        };

        pc.onicecandidate = (event) => {
          if (event.candidate) {
            socket.emit('webrtc-ice-candidate', { sala: salaId, candidate: event.candidate });
          }
        };

        socket.on('call-accepted', async () => {
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          socket.emit('webrtc-offer', { sala: salaId, offer });
        });

        socket.on('webrtc-offer', async (offer) => {
          await pc.setRemoteDescription(new RTCSessionDescription(offer));
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          socket.emit('webrtc-answer', { sala: salaId, answer });
        });

        socket.on('webrtc-answer', async (answer) => {
          await pc.setRemoteDescription(new RTCSessionDescription(answer));
        });

        socket.on('webrtc-ice-candidate', async (candidate) => {
          await pc.addIceCandidate(new RTCIceCandidate(candidate));
        });
      };

      setupPeerConnection().catch(err => console.error("Fallo de hardware:", err));

      return () => {
        if (streamLocalRef.current) streamLocalRef.current.getTracks().forEach(track => track.stop());
        if (pantallaStreamRef.current) pantallaStreamRef.current.getTracks().forEach(track => track.stop());
        if (peerConnectionRef.current) peerConnectionRef.current.close();
        socket.off('call-accepted');
        socket.off('webrtc-offer');
        socket.off('webrtc-answer');
        socket.off('webrtc-ice-candidate');
        setHayVideoRemoto(false);
      };
    }
  }, [tabAsesoria, usuarioReal, salaId, llamadaEstado]);

  // CORRECCIÓN: Función real de compartir pantalla
  const toggleCompartirPantalla = async () => {
      try {
          if (pantallaStreamRef.current) {
              // Detener pantalla y volver a cámara
              pantallaStreamRef.current.getTracks().forEach(track => track.stop());
              pantallaStreamRef.current = null;
              
              const videoTrack = streamLocalRef.current.getVideoTracks()[0];
              const sender = peerConnectionRef.current.getSenders().find(s => s.track.kind === 'video');
              if (sender) sender.replaceTrack(videoTrack);
              return;
          }

          const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
          pantallaStreamRef.current = screenStream;
          const screenTrack = screenStream.getVideoTracks()[0];
          
          const sender = peerConnectionRef.current.getSenders().find(s => s.track.kind === 'video');
          if (sender) sender.replaceTrack(screenTrack);

          screenTrack.onended = () => {
              pantallaStreamRef.current = null;
              const videoTrack = streamLocalRef.current.getVideoTracks()[0];
              if (sender) sender.replaceTrack(videoTrack);
          };
      } catch (error) {
          console.error("Error compartiendo pantalla:", error);
      }
  };

  const toggleMicrofono = () => {
    const audioTrack = streamLocalRef.current?.getAudioTracks()[0];
    if (audioTrack) {
      audioTrack.enabled = !audioTrack.enabled;
      setMicrofonoActivado(audioTrack.enabled);
    }
  };

  const toggleCamara = () => {
    const videoTrack = streamLocalRef.current?.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.enabled = !videoTrack.enabled;
      setCamaraActivada(videoTrack.enabled);
    }
  };

  return {
    videoWebcamLocalRef, videoRemotoRef, hayVideoRemoto, 
    microfonoActivado, camaraActivada, toggleMicrofono, toggleCamara,
    realizarLlamadaInmediata, contestarLlamada, rechazarLlamada,
    llamadaEstado, llamadaEntranteData, toggleCompartirPantalla
  };
};