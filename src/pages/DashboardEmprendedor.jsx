import { css } from '../assets/utils/theme';
import { GraficaBarras } from '../components/GraficaBarras';
import { Iconos } from '../assets/utils/icons';

export const DashboardEmprendedor = ({ 
  balanceNeto, 
  ingresosTotales, 
  gastosTotales, 
  datosGraficaDashboard, 
  movimientos, 
  setTabActiva, 
  borrarRegistroBD 
}) => {
  return (
    <div>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
        <div style={css.tarjeta}>
          <span style={{ color: '#475569', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase' }}>Liquidez Operativa Calculada</span>
          <h2 style={{ margin: '10px 0 0 0', fontSize: '32px', color: balanceNeto >= 0 ? '#0f172a' : '#ef4444', fontWeight: '900' }}>
            ${balanceNeto.toLocaleString('es-MX')}
          </h2>
        </div>
        <div style={{...css.tarjeta, borderTop: '4px solid #059669'}}>
          <span style={{ color: '#475569', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase' }}>Ingreso Bruto de Sistemas</span>
          <h2 style={{ margin: '10px 0 0 0', fontSize: '32px', fontWeight: '900' }}>
            ${ingresosTotales.toLocaleString('es-MX')}
          </h2>
        </div>
        <div style={{...css.tarjeta, borderTop: '4px solid #ef4444'}}>
          <span style={{ color: '#475569', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase' }}>Flujo de Salida Agregado</span>
          <h2 style={{ margin: '10px 0 0 0', fontSize: '32px', fontWeight: '900' }}>
            ${gastosTotales.toLocaleString('es-MX')}
          </h2>
        </div>
      </div>

      {/* Inyección de Gráfico SVG Dinámico */}
      <GraficaBarras datos={datosGraficaDashboard} titulo="Proyección de Flujo de Efectivo (Últimos 5 periodos)" />

      <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginTop: '30px' }}>
         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ margin: '0', color: '#0f172a', fontWeight: '800' }}>Log de Últimas Operaciones Ejecutadas</h3>
            <button style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' }} onClick={() => setTabActiva('movimientos')}>
              Ver Libro Mayor Completo →
            </button>
         </div>
         <div style={{ overflowX: 'auto' }}>
           <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '600px' }}>
             <thead>
               <tr>
                 <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>TIMESTAMP (UTC)</th>
                 <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>NODO DESCRIPTIVO</th>
                 <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>CATEGORÍA</th>
                 <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>VALOR NETO</th>
                 <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>RUTINA</th>
               </tr>
             </thead>
             <tbody>
               {movimientos.slice(0, 5).map(m => (
                 <tr key={m.id_movimiento} style={{ transition: 'background-color 0.2s', ':hover': { backgroundColor: '#f8fafc' } }}>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontSize: '14px', color: '#475569', fontWeight: '500'}}>{m.fecha ? String(m.fecha).split('T')[0] : ''}</td>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontWeight: '700', fontSize: '14px', color: '#0f172a'}}>{m.descripcion}</td>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}><span style={css.badge}>{m.categoria}</span></td>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: m.tipo_movimiento === 'Ingreso' || m.tipo === 'Ingreso' ? '#065f46' : '#dc2626', fontWeight: 'bold', fontSize: '14px'}}>${Number(m.monto).toLocaleString('es-MX')}</td>
                   <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}><button onClick={() => borrarRegistroBD(m.id_movimiento)} style={{ background: '#fee2e2', borderRadius: '6px', padding: '6px', border: 'none', cursor: 'pointer', color: '#ef4444' }}>{Iconos.Borrar}</button></td>
                 </tr>
               ))}
               {movimientos.length === 0 && <tr><td colSpan="5" style={{textAlign: 'center', padding: '40px', color: '#64748b', fontWeight: '600'}}>Base de datos vacía. No hay operaciones sincronizadas en la pila.</td></tr>}
             </tbody>
           </table>
         </div>
      </div>
    </div>
  );
};