export const MonitorPagos = () => {
  return (
    <div style={{ maxWidth: '1000px' }}>
      <h2 style={{ color: '#0f172a', fontSize: '28px', marginBottom: '10px', fontWeight: '900' }}>Control del API Transaccional de Pagos</h2>
      <p style={{ color: '#475569', marginBottom: '30px', fontWeight: '500' }}>Revisa la facturación bruta, logs de Webhooks del procesador de pagos y los cobros de las suscripciones mensuales.</p>
      <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflowX: 'auto' }}>
         <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '700px' }}>
           <thead>
             <tr>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ID RECIBO (HASH)</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>CLIENTE ORIGEN</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>MONTO TRANSFERIDO</th>
               <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ESTADO WEBHOOK</th>
             </tr>
           </thead>
           <tbody>
             <tr>
               <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: '#475569', fontWeight: '600', fontFamily: 'monospace'}}>INV-2026-X8FA9</td>
               <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontWeight: '800', color: '#0f172a'}}>Juan Pérez (EcoStore)</td>
               <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontWeight: '900', color: '#059669'}}>$199.00</td>
               <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}><span style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '6px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', border: '1px solid #059669' }}>200 OK: PAGADO</span></td>
             </tr>
             <tr>
               <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: '#475569', fontWeight: '600', fontFamily: 'monospace'}}>INV-2026-B3C21</td>
               <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontWeight: '800', color: '#0f172a'}}>Ana Martínez (Café Verde)</td>
               <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontWeight: '900', color: '#2563eb'}}>$1,999.00 <span style={{fontSize: '11px', color: '#64748b'}}>(Anual)</span></td>
               <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}><span style={{ backgroundColor: '#fef3c7', color: '#92400e', padding: '6px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', border: '1px solid #d97706' }}>102: PENDING</span></td>
             </tr>
           </tbody>
         </table>
      </div>
    </div>
  );
};