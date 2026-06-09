import { useState, useEffect } from 'react';
import { css } from '../../assets/utils/theme';
import { Iconos } from '../../assets/utils/icons';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

export const SoporteTickets = ({ usuarioReal, setTabActiva, formSoporte, setFormSoporte }) => {
  const [ticketsSoporte, setTicketsSoporte] = useState([]);

  useEffect(() => {
    if (usuarioReal?.suscripcion !== 'Gratuito') {
      // FETCH USANDO LA VARIABLE DE ENTORNO
      fetch(`${BACKEND_URL}/api/tickets`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('ecoLedger_token')}` }
      })
      .then(res => res.json())
      .then(data => setTicketsSoporte(Array.isArray(data) ? data : []))
      .catch(err => console.error("Error al cargar tickets:", err));
    }
  }, [usuarioReal]);

  const enviarTicketSoporteReal = async () => {
    if (!formSoporte.tema || !formSoporte.descripcion) return alert("Completa el formulario.");

    let asignadoA = "Equipo General";
    if (formSoporte.tema === 'Pagos') asignadoA = "Anette Virginia González González";
    else if (formSoporte.tema === 'Sistemas') asignadoA = "Briza Martínez Hernández";
    else if (formSoporte.tema === 'Auditoria') asignadoA = "José Miguel Peña Ortiz";
    else if (formSoporte.tema === 'Fiscal') asignadoA = "Eliu Alejandro Salero Enríquez";

    try {
      // FETCH USANDO LA VARIABLE DE ENTORNO
      const response = await fetch(`${BACKEND_URL}/api/tickets`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('ecoLedger_token')}` 
        },
        body: JSON.stringify({ 
            tema: formSoporte.tema, 
            descripcion: formSoporte.descripcion, 
            asignado: asignadoA 
        })
      });

      const data = await response.json();
      if(response.ok) {
          setTicketsSoporte([data.ticket, ...ticketsSoporte]);
          setFormSoporte({ tema: '', descripcion: '' });
          alert(`Ticket enviado con éxito. Canalizado a: ${asignadoA}`);
      } else {
          alert(data.error);
      }
    } catch (error) {
      // Al imprimir el error en consola, ESLint detecta que la variable sí se está usando
      console.error("Detalle técnico del fallo:", error); 
      alert("Error de conexión al inyectar el ticket.");
    }
  };

  if (usuarioReal?.suscripcion === 'Gratuito') {
    return (
      <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1' }}>
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <div style={{ fontSize: '48px', marginBottom: '15px', color: '#cbd5e1' }}>{Iconos.Lock}</div>
          <h2 style={{ color: '#0f172a', fontWeight: '900' }}>Soporte Prioritario Nivel Premium</h2>
          <p style={{ color: '#475569', marginBottom: '20px' }}>El acceso directo mediante sockets a nuestro equipo de ingenieros y auditores especializados requiere habilitar la suscripción Premium.</p>
          <button style={css.btnPrincipal} onClick={() => setTabActiva('suscripciones')}>Mejorar Infraestructura a Premium</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1' }}>
      <h2 style={{ margin: '0 0 20px 0', color: '#0f172a', fontWeight: '900' }}>Centro de Aclaraciones y Soporte en Línea</h2>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <div style={{ flex: 1 }}>
          <label style={css.labelAuth}>Tema Central del Log</label>
          <select style={{...css.inputAuth, marginBottom: '0'}} value={formSoporte.tema} onChange={e => setFormSoporte({...formSoporte, tema: e.target.value})}>
            <option value="">Selecciona un nodo de atención...</option>
            <option value="Pagos">Pagos y Suscripciones de Plataforma (Se asocia a Anette)</option>
            <option value="Sistemas">Falla de Red o Plataforma (Se asocia a Briza)</option>
            <option value="Auditoria">Dudas de Auditoría / Videollamada (Se asocia a José Miguel)</option>
            <option value="Fiscal">Inconsistencias con SAT o Impuestos (Se asocia a Eliu)</option>
          </select>
        </div>
      </div>
      <label style={css.labelAuth}>Descripción del Problema Operativo</label>
      <textarea style={{...css.inputAuth, height: '120px', resize: 'none'}} placeholder="Describe la traza del error o tu consulta en detalle..." value={formSoporte.descripcion} onChange={e => setFormSoporte({...formSoporte, descripcion: e.target.value})}></textarea>
      <button style={css.btnPrincipal} onClick={enviarTicketSoporteReal}>Inyectar Ticket en Cola de Atención</button>

      <h3 style={{ marginTop: '50px', color: '#0f172a', fontWeight: '900', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>Mis Peticiones Activas</h3>
      {ticketsSoporte.length === 0 ? <p style={{color: '#94a3b8', fontWeight: '500'}}>El array de tickets está vacío. Ningún proceso pendiente.</p> : (
        ticketsSoporte.map(t => (
          <div key={t.id || t.id_ticket} style={{ border: '1px solid #cbd5e1', padding: '20px', borderRadius: '12px', marginTop: '15px', backgroundColor: '#f8fafc', position: 'relative' }}>
            <span style={{ position: 'absolute', top: '20px', right: '20px', fontSize: '12px', color: '#64748b', fontWeight: 'bold' }}>ID: #{t.id || t.id_ticket}</span>
            <span style={{...css.badge, backgroundColor: '#e0e7ff', color: '#3730a3', border: '1px solid #4f46e5'}}>{t.tema}</span>
            <strong style={{ display: 'block', margin: '15px 0', fontSize: '16px', color: '#0f172a', lineHeight: '1.5' }}>{t.descripcion || t.desc}</strong>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#64748b', backgroundColor: '#fff', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0', width: 'fit-content' }}>
               <span>Asignado al especialista: <b style={{color: '#059669'}}>{t.asignado}</b></span>
               <span style={{ color: '#cbd5e1' }}>|</span>
               <span>Estado en pipeline: <span style={{color: '#d97706', fontWeight: 'bold'}}>{t.estado}</span></span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};