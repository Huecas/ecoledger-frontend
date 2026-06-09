import { css } from '../../assets/utils/theme';
import { Iconos } from '../../assets/utils/icons';

export const LibroMayor = ({ filtroMes, setFiltroMes, movimientosFiltrados, borrarRegistroBD }) => {
  return (
    <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
          <h3 style={{ margin: '0', color: '#0f172a', fontWeight: '800' }}>Registro Extendido de Auditoría (Libro Mayor)</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
             <label style={{ fontSize: '14px', fontWeight: 'bold', color: '#334155' }}>Filtrar Periodo:</label>
             <select style={{...css.inputAuth, marginBottom: 0, padding: '8px 12px', width: 'auto'}} value={filtroMes} onChange={(e) => setFiltroMes(e.target.value)}>
               <option value="Todos">Histórico Completo</option>
               <option value="1">Enero</option>
               <option value="2">Febrero</option>
               <option value="3">Marzo</option>
               <option value="4">Abril</option>
               <option value="5">Mayo</option>
             </select>
          </div>
       </div>
       <div style={{ overflowX: 'auto' }}>
         <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '800px' }}>
           <thead>
             <tr>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>TIMESTAMP</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>NODO DESCRIPTIVO</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ROOT CATEGORY</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>MÉTODO</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>VALOR NETO</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>RUTINAS DE SIS.</th>
             </tr>
           </thead>
           <tbody>
             {movimientosFiltrados.map(m => (
               <tr key={m.id_movimiento} style={{ transition: 'background-color 0.2s', ':hover': { backgroundColor: '#f8fafc' } }}>
                 <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontSize: '14px', color: '#475569', fontWeight: '500'}}>{m.fecha ? String(m.fecha).split('T')[0] : ''} <span style={{fontSize: '11px', color: '#94a3b8'}}>{m.fecha ? String(m.fecha).split('T')[1].substring(0,5) : ''}</span></td>
                 <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontWeight: '700', fontSize: '14px', color: '#0f172a'}}>{m.descripcion}</td>
                 <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontSize: '14px', color: '#475569'}}><span style={css.badge}>{m.categoria}</span></td>
                 <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontSize: '13px', color: '#64748b', fontWeight: 'bold'}}>{m.metodo_de_pago || 'Desconocido'}</td>
                 <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: m.tipo_movimiento === 'Ingreso' || m.tipo === 'Ingreso' ? '#065f46' : '#dc2626', fontWeight: 'bold', fontSize: '14px'}}>${Number(m.monto).toLocaleString('es-MX')}</td>
                 <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                       <button style={{ background: '#e0e7ff', borderRadius: '6px', padding: '6px', border: 'none', cursor: 'pointer', color: '#4f46e5' }} title="Editar (Funcionalidad Simulada)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></button>
                       <button onClick={() => borrarRegistroBD(m.id_movimiento)} style={{ background: '#fee2e2', borderRadius: '6px', padding: '6px', border: 'none', cursor: 'pointer', color: '#ef4444' }} title="Eliminar registro Permanentemente">{Iconos.Borrar}</button>
                    </div>
                 </td>
               </tr>
             ))}
             {movimientosFiltrados.length === 0 && <tr><td colSpan="6" style={{textAlign: 'center', padding: '40px', color: '#64748b', fontWeight: '600'}}>No se encontraron registros en la tabla indexada para el periodo seleccionado.</td></tr>}
           </tbody>
         </table>
       </div>
    </div>
  );
};