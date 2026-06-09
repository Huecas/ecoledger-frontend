import { css } from '../../assets/utils/theme';
import { Iconos } from '../../assets/utils/icons';

export const CalculoFiscal = ({ usuarioReal, impuestosEstimados, setTabActiva }) => {
  if (usuarioReal?.suscripcion === 'Gratuito') {
    return (
      <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <div style={{ fontSize: '48px', marginBottom: '15px', color: '#cbd5e1' }}>{Iconos.Lock}</div>
          <h2 style={{ color: '#0f172a', fontWeight: '900' }}>Calculadora Fiscal Bloqueada</h2>
          <p style={{ color: '#475569', marginBottom: '20px' }}>Las proyecciones algorítmicas de ISR (RESICO) e IVA están reservadas para usuarios Premium.</p>
          <button style={css.btnPrincipal} onClick={() => setTabActiva('suscripciones')}>Habilitar Instancia Premium</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px', borderBottom: '2px solid #e2e8f0', paddingBottom: '15px' }}>
        <div style={{ backgroundColor: '#1e293b', padding: '10px', borderRadius: '12px', color: '#fff' }}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="10" x2="16" y2="10"/><line x1="12" y1="10" x2="12" y2="10"/><line x1="8" y1="10" x2="8" y2="10"/><line x1="16" y1="14" x2="16" y2="14"/><line x1="12" y1="14" x2="12" y2="14"/><line x1="8" y1="14" x2="8" y2="14"/><line x1="16" y1="18" x2="16" y2="18"/><line x1="12" y1="18" x2="12" y2="18"/><line x1="8" y1="18" x2="8" y2="18"/></svg></div>
        <div>
          <h2 style={{ margin: '0', color: '#0f172a', fontWeight: '900' }}>Motor de Simulación Fiscal</h2>
          <span style={{ fontSize: '13px', color: '#64748b', fontWeight: 'bold' }}>Parámetros configurados bajo: Régimen Simplificado de Confianza (RESICO)</span>
        </div>
      </div>

      <p style={{ color: '#475569', marginBottom: '30px', fontWeight: '500', lineHeight: '1.6' }}>El algoritmo procesa todo tu libro mayor del mes en curso para generar una proyección dinámica de tus obligaciones ante la autoridad tributaria. Estos datos son estimativos y no suplen la declaración oficial en el portal del SAT.</p>

      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '300px' }}>
           <h3 style={{ borderLeft: '4px solid #059669', paddingLeft: '10px', color: '#0f172a' }}>Cálculo de ISR (RESICO)</h3>
           <div style={{ backgroundColor: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}><span style={{color: '#64748b', fontWeight: 'bold'}}>Ingresos Base Gravable:</span><span style={{color: '#0f172a', fontWeight: '800'}}>${impuestosEstimados.ingresosBrutos.toLocaleString('es-MX')}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}><span style={{color: '#64748b', fontWeight: 'bold'}}>Tasa Algorítmica Aplicada:</span><span style={{color: '#0f172a', fontWeight: '800'}}>{impuestosEstimados.tasaAplicable}</span></div>
              <div style={{ height: '1px', backgroundColor: '#cbd5e1', margin: '15px 0' }}></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{color: '#059669', fontWeight: '900'}}>ISR Proyectado:</span><span style={{color: '#059669', fontWeight: '900', fontSize: '20px'}}>${impuestosEstimados.isrEstimado.toLocaleString('es-MX')}</span></div>
           </div>
        </div>
        
        <div style={{ flex: 1, minWidth: '300px' }}>
           <h3 style={{ borderLeft: '4px solid #2563eb', paddingLeft: '10px', color: '#0f172a' }}>Estimación del IVA</h3>
           <div style={{ backgroundColor: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}><span style={{color: '#64748b', fontWeight: 'bold'}}>IVA Trasladado (Cobrado):</span><span style={{color: '#0f172a', fontWeight: '800'}}>${impuestosEstimados.ivaCobrado.toLocaleString('es-MX')}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}><span style={{color: '#64748b', fontWeight: 'bold'}}>IVA Acreditable (Pagado):</span><span style={{color: '#ef4444', fontWeight: '800'}}>-${impuestosEstimados.ivaPagado.toLocaleString('es-MX')}</span></div>
              <div style={{ height: '1px', backgroundColor: '#cbd5e1', margin: '15px 0' }}></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{color: '#2563eb', fontWeight: '900'}}>IVA a Pagar al SAT:</span><span style={{color: '#2563eb', fontWeight: '900', fontSize: '20px'}}>${impuestosEstimados.ivaAPagar.toLocaleString('es-MX')}</span></div>
           </div>
        </div>
      </div>

      <div style={{ backgroundColor: '#0f172a', color: '#fff', padding: '24px', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
         <div>
           <span style={{ display: 'block', fontSize: '13px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>Total Estimado de Contribuciones del Periodo</span>
           <h2 style={{ margin: '5px 0 0 0', fontSize: '36px', fontWeight: '900' }}>${impuestosEstimados.totalImpuestos.toLocaleString('es-MX')} MXN</h2>
         </div>
         <button style={{ backgroundColor: '#059669', color: '#fff', border: 'none', padding: '14px 24px', borderRadius: '10px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {Iconos.Descarga} Exportar Pre-Declaración
         </button>
      </div>
    </div>
  );
};