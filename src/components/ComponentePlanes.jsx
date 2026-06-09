import { css } from '../assets/utils/theme';
import { Iconos } from '../assets/utils/icons';

export const ComponentePlanes = ({ modoInterno, setVista, usuarioReal, iniciarPagoModal, setPlanPreseleccionado }) => {
  // ... resto del código
  const planActual = usuarioReal?.suscripcion || 'Gratuito';

  const seleccionarYRegistrar = (plan) => {
    if (setPlanPreseleccionado) setPlanPreseleccionado(plan);
    setVista('registro');
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* PLAN GRATUITO */}
      <div style={css.planCard(false)}>
        <h3 style={{ fontSize: '24px', color: '#0f172a', margin: '0 0 10px 0', fontWeight: '800' }}>Plan Gratuito</h3>
        <p style={{ color: '#475569', fontSize: '14px', marginBottom: '20px' }}>Para emprendedores físicos y microempresas ecológicas que van iniciando.</p>
        <h2 style={{ fontSize: '48px', color: '#0f172a', margin: '0 0 30px 0', fontWeight: '900' }}>$0 <span style={{ fontSize: '16px', color: '#64748b', fontWeight: '600' }}>/mes</span></h2>
        
        <div style={{ marginBottom: '20px' }}>
            <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#059669', textTransform: 'uppercase' }}>Incluye:</span>
            <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 20px 0', color: '#334155', lineHeight: '2.5', fontWeight: '500' }}>
              <li>{Iconos.Check} Registro de ingresos y gastos.</li>
              <li>{Iconos.Check} Dashboard básico y 1 reporte mensual.</li>
              <li>{Iconos.Check} Recordatorios básicos.</li>
              <li>{Iconos.Check} Acceso limitado al centro educativo.</li>
            </ul>
            <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#ef4444', textTransform: 'uppercase' }}>Limitaciones:</span>
            <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 30px 0', color: '#94a3b8', lineHeight: '2.5', fontWeight: '500' }}>
              <li>{Iconos.Cerrar} Sin asesorías en línea.</li>
              <li>{Iconos.Cerrar} Sin auditorías ni exportaciones avanzadas.</li>
              <li>{Iconos.Cerrar} Almacenamiento limitado en la nube.</li>
            </ul>
        </div>

        {modoInterno ? (
          <button style={{ ...css.btnSecundario, width: '100%', opacity: planActual === 'Gratuito' ? 0.5 : 1 }} disabled={planActual === 'Gratuito'} onClick={() => iniciarPagoModal('Gratuito')}>
            {planActual === 'Gratuito' ? 'Plan Actual' : 'Bajar a Plan Gratuito'}
          </button>
        ) : (
          <button style={{ ...css.btnSecundario, width: '100%' }} onClick={() => seleccionarYRegistrar('Gratuito')}>Comenzar Gratis</button>
        )}
      </div>

      {/* PLAN PREMIUM */}
      <div style={css.planCard(true)}>
        <div style={{ position: 'absolute', top: '0px', left: '0px', right: '0px', backgroundColor: '#059669', color: '#fff', padding: '6px 16px', textAlign: 'center', fontSize: '13px', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(5, 150, 105, 0.3)' }}>PLAN RECOMENDADO</div>
        <h3 style={{ fontSize: '24px', color: '#0f172a', margin: '30px 0 10px 0', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '800' }}>{Iconos.Estrella} Plan Premium</h3>
        <p style={{ color: '#475569', fontSize: '14px', marginBottom: '20px' }}>Para empresas que requieren control total, auditoría constante y asesoría fiscal.</p>
        <h2 style={{ fontSize: '48px', color: '#0f172a', margin: '0', fontWeight: '900' }}>$199 <span style={{ fontSize: '16px', color: '#64748b', fontWeight: '600' }}>MXN /mes</span></h2>
        <p style={{ color: '#059669', fontSize: '14px', fontWeight: 'bold', margin: '5px 0 30px 0' }}>o pago anual de $1,999 MXN</p>
        
        <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#059669', textTransform: 'uppercase' }}>Beneficios Exclusivos:</span>
        <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 30px 0', color: '#334155', lineHeight: '2.5', fontWeight: '500' }}>
          <li>{Iconos.Check} <strong>Contabilidad Avanzada:</strong> Reportes ilimitados, gráficas y exportación PDF/Excel.</li>
          <li>{Iconos.Check} <strong>Asesorías en Línea:</strong> Videollamadas y chat prioritario con especialistas.</li>
          <li>{Iconos.Check} <strong>Soporte Fiscal:</strong> Asignación de tickets a equipo experto (Anette, Briza, etc).</li>
          <li>{Iconos.Check} <strong>Auditorías Automatizadas:</strong> Detección de errores fiscales y financieros.</li>
          <li>{Iconos.Check} <strong>Extras:</strong> Almacenamiento ilimitado y acceso total al centro educativo.</li>
        </ul>

        {modoInterno ? (
          <button style={{ ...css.btnPrincipal, width: '100%', opacity: planActual === 'Premium' ? 0.5 : 1 }} disabled={planActual === 'Premium'} onClick={() => iniciarPagoModal('Premium')}>
            {planActual === 'Premium' ? 'Plan Actual' : 'Actualizar a Premium ($199/mes)'}
          </button>
        ) : (
          <button style={{ ...css.btnPrincipal, width: '100%' }} onClick={() => seleccionarYRegistrar('Premium')}>Elegir Plan Premium</button>
        )}
      </div>
    </div>
  );
};