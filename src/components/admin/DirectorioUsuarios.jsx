import { useState, useEffect, useMemo } from 'react';
import { css } from '../../assets/utils/theme';
import { socket } from '../../hooks/useSockets';

export const DirectorioUsuarios = ({ listaUsuarios, setUsuarioSeleccionado }) => {
  const [busqueda, setBusqueda] = useState('');
  
  // Guardamos un diccionario solo con los IDs de los usuarios conectados
  const [usuariosOnline, setUsuariosOnline] = useState({});

  useEffect(() => {
    // Manejadores para actualizar el diccionario local de conexiones
    const handleOnline = (data) => {
      setUsuariosOnline(prev => ({ ...prev, [data.id_usuario]: true }));
    };

    const handleOffline = (data) => {
      setUsuariosOnline(prev => ({ ...prev, [data.id_usuario]: false }));
    };

    socket.on('user-online', handleOnline);
    socket.on('user-offline', handleOffline);

    return () => {
      socket.off('user-online', handleOnline);
      socket.off('user-offline', handleOffline);
    };
  }, []);

  // Derivamos la lista combinando los datos de PostgreSQL (listaUsuarios) con los Sockets (usuariosOnline)
  const usuariosMapeados = useMemo(() => {
    return listaUsuarios.map(u => ({
      ...u,
      conectado: usuariosOnline[u.id_usuario] !== undefined ? usuariosOnline[u.id_usuario] : u.conectado
    }));
  }, [listaUsuarios, usuariosOnline]);

  const usuariosFiltrados = usuariosMapeados.filter(u => 
    u.nombre_completo.toLowerCase().includes(busqueda.toLowerCase()) || 
    (u.rfc && u.rfc.toLowerCase().includes(busqueda.toLowerCase()))
  );

  return (
    <div style={{ maxWidth: '1000px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ color: '#0f172a', fontSize: '28px', marginBottom: '10px', fontWeight: '900' }}>Directorio de Nodos Emprendedores</h2>
          <p style={{ color: '#475569', margin: 0, fontWeight: '500' }}>Panel de administración profunda de clientes activos y privilegios de planes.</p>
        </div>
        <input 
          type="text" 
          placeholder="Buscar por RFC o Nombre..." 
          style={{...css.inputAuth, width: '300px', marginBottom: 0}} 
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>
      
      <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflowX: 'auto' }}>
         <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '800px' }}>
           <thead>
             <tr>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ID NODO</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ENTIDAD</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>PLAN ACTIVO</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>TELEMETRÍA RED</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ACCIONES</th>
             </tr>
           </thead>
           <tbody>
             {usuariosFiltrados.length === 0 ? (
               <tr>
                 <td colSpan="5" style={{textAlign: 'center', padding: '40px', color: '#64748b', fontWeight: '600'}}>
                   Ningún nodo coincide con la firma de búsqueda.
                 </td>
               </tr>
             ) : (
               usuariosFiltrados.map((usr) => (
                 <tr key={usr.id_usuario} style={{ transition: 'background-color 0.2s' }}>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '13px', fontWeight: 'bold'}}>
                     #{usr.id_usuario}
                   </td>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontWeight: '800', color: '#0f172a'}}>
                     {usr.nombre_completo}
                     <br/>
                     <span style={{fontSize: '11px', color: '#94a3b8', fontWeight: 'normal'}}>{usr.correo_electronico}</span>
                   </td>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}>
                     <span style={{
                       ...css.badge, 
                       backgroundColor: usr.plan_suscripcion === 'Premium' ? '#fef3c7' : usr.plan_suscripcion === 'Admin' ? '#e0e7ff' : '#f1f5f9', 
                       color: usr.plan_suscripcion === 'Premium' ? '#92400e' : usr.plan_suscripcion === 'Admin' ? '#3730a3' : '#475569', 
                       border: `1px solid ${usr.plan_suscripcion === 'Premium' ? '#d97706' : usr.plan_suscripcion === 'Admin' ? '#4f46e5' : '#cbd5e1'}`
                     }}>
                       {usr.plan_suscripcion || 'Gratuito'}
                     </span>
                   </td>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}>
                     <span style={{
                       color: usr.conectado ? '#059669' : '#64748b', 
                       fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px'
                     }}>
                       <div style={{
                         width:'8px', height:'8px', borderRadius:'50%', 
                         backgroundColor: usr.conectado ? '#059669' : '#94a3b8',
                         boxShadow: usr.conectado ? '0 0 8px #059669' : 'none'
                       }}></div>
                       {usr.conectado ? 'ONLINE' : 'OFFLINE'}
                     </span>
                   </td>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}>
                     <button 
                       onClick={() => setUsuarioSeleccionado(usr)} 
                       style={{...css.btnSecundario, padding: '8px 12px', fontSize: '12px', color: '#059669', borderColor: '#059669', margin: 0}}
                     >
                       Interceptar Canal CRM
                     </button>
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