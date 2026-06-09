import { css } from '../../assets/utils/theme';
import { Iconos } from '../../assets/utils/icons';

export const MotorAuditoria = ({ usuarioReal, setTabActiva, ejecutarAuditoria }) => {
  if (usuarioReal?.suscripcion === 'Gratuito') {
    return (
      <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1' }}>
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <div style={{ fontSize: '48px', marginBottom: '15px', color: '#cbd5e1' }}>{Iconos.Lock}</div>
          <h2 style={{ color: '#0f172a', fontWeight: '900' }}>Función Exclusiva de Nivel Premium</h2>
          <p style={{ color: '#475569', marginBottom: '20px' }}>La inteligencia algorítmica y la detección de errores de auditoría profunda están reservados para el plan Premium. Escalar la arquitectura cuesta ciclos de procesamiento.</p>
          <button style={css.btnPrincipal} onClick={() => setTabActiva('suscripciones')}>Actualizar a Premium</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1' }}>
      <h2 style={{ margin: '0 0 20px 0', color: '#0f172a', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '10px' }}>{Iconos.Auditoria} Motor de Auditoría Analítica</h2>
      <p style={{ color: '#475569', marginBottom: '30px', lineHeight: '1.6' }}>El sistema escanea tu libro mayor y metadatos cruzando algoritmos con las reglas vigentes de la autoridad hacendaria para advertir focos de atención y vulnerabilidades operativas.</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {ejecutarAuditoria().length === 0 ? (
          <div style={{ padding: '25px', backgroundColor: '#d1fae5', color: '#065f46', borderRadius: '12px', fontWeight: 'bold', border: '1px solid #059669', display: 'flex', alignItems: 'center', gap: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            Tus libros contables pasaron exitosamente los tests unitarios fiscales. No detectamos anomalías en las matrices de datos. ¡Operación óptima!
          </div>
        ) : (
          ejecutarAuditoria().map((alerta, index) => (
            <div key={index} style={{ padding: '20px 25px', backgroundColor: alerta.tipo === 'Peligro' ? '#fee2e2' : alerta.tipo === 'Advertencia' ? '#fef3c7' : '#e0e7ff', borderLeft: `6px solid ${alerta.tipo === 'Peligro' ? '#ef4444' : alerta.tipo === 'Advertencia' ? '#f59e0b' : '#3b82f6'}`, borderRadius: '12px', display: 'flex', gap: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
               <div style={{ color: alerta.tipo === 'Peligro' ? '#ef4444' : alerta.tipo === 'Advertencia' ? '#f59e0b' : '#3b82f6', marginTop: '2px' }}>
                  {alerta.tipo === 'Peligro' ? Iconos.AlertaRojo : alerta.tipo === 'Advertencia' ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> : Iconos.InfoAzul}
               </div>
               <div>
                 <strong style={{ display: 'block', color: '#0f172a', marginBottom: '5px', fontSize: '16px', fontWeight: '900' }}>Alerta Nivel: {alerta.tipo.toUpperCase()}</strong>
                 <span style={{ color: '#334155', fontWeight: '500', lineHeight: '1.5', display: 'block' }}>{alerta.msj}</span>
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};