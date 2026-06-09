export const ColaAsesorias = ({ asesorias, actualizarEstadoTicket }) => {
  return (
    <div style={{ maxWidth: '1000px' }}>
      <h2 style={{ color: '#0f172a', fontSize: '28px', margin: '0 0 10px 0', fontWeight: '900' }}>Auditoría: Peticiones de Asesoría WebRTC</h2>
      <p style={{ color: '#475569', marginBottom: '30px', fontWeight: '500' }}>Administra el pipeline de la cola. Aprueba, asigna o pospone las sesiones de videollamada de los contribuyentes.</p>
      <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflowX: 'auto' }}>
         <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '800px' }}>
           <thead>
             <tr>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>CLIENTE NODO</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>TIMESTAMPS</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>TEMA Y LOG</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ESTADO ACTUAL</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ACCIÓN LÓGICA</th>
             </tr>
           </thead>
           <tbody>
             {asesorias.length === 0 ? (
               <tr><td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: '#64748b', fontWeight: '600' }}>El stack de peticiones está completamente limpio.</td></tr>
             ) : (
               asesorias.map(cita => (
                 <tr key={cita.id_asesoria} style={{transition: 'background-color 0.2s'}}>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontWeight: '900', color: '#0f172a'}}>{cita.cliente_nombre || 'Usuario Cliente'}</td>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: '#475569', fontWeight: '600'}}>{String(cita.fecha_hora).replace('T', ' ')} hrs</td>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: '#475569', fontWeight: '500', fontSize: '14px', maxWidth: '250px'}}>{cita.notas || 'Sin payload descriptivo'}</td>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}>
                      <span style={{ 
                          display: 'inline-block',
                          backgroundColor: cita.estado === 'ACEPTADA' ? '#d1fae5' : cita.estado === 'RECHAZADA' ? '#fee2e2' : cita.estado === 'POSPUESTA' ? '#fef3c7' : '#f1f5f9', 
                          color: cita.estado === 'ACEPTADA' ? '#065f46' : cita.estado === 'RECHAZADA' ? '#991b1b' : cita.estado === 'POSPUESTA' ? '#92400e' : '#475569', 
                          padding: '4px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: 'bold', 
                          border: `1px solid ${cita.estado === 'ACEPTADA' ? '#059669' : cita.estado === 'RECHAZADA' ? '#ef4444' : cita.estado === 'POSPUESTA' ? '#f59e0b' : '#94a3b8'}`
                        }}>
                          {cita.estado || 'PENDIENTE'}
                      </span>
                   </td>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}>
                      <div style={{ display: 'flex', gap: '5px' }}>
                         <button onClick={() => actualizarEstadoTicket(cita.id_asesoria, 'ACEPTADA')} style={{backgroundColor: '#059669', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s', ':hover': {filter: 'brightness(1.1)'}}}>Aprobar</button>
                         <button onClick={() => actualizarEstadoTicket(cita.id_asesoria, 'RECHAZADA')} style={{backgroundColor: '#ef4444', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer'}}>Denegar</button>
                         <button onClick={() => actualizarEstadoTicket(cita.id_asesoria, 'POSPUESTA')} style={{backgroundColor: '#f59e0b', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer'}}>Delay</button>
                      </div>
                   </td>
                 </tr>
               ))
             )}
           </tbody>
         </table>
      </div>
    </div>
  );
};