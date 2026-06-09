import { Iconos } from '../../assets/utils/icons';

export const Notificaciones = ({ alertasSistema, procesarAlerta }) => {
  return (
    <div style={{ maxWidth: '800px' }}>
      <h2 style={{ margin: '0 0 10px 0', color: '#0f172a', fontSize: '24px', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '900' }}>
        {Iconos.Campana} Interfaz de Notificaciones del Sistema
      </h2>
      <p style={{ color: '#475569', marginBottom: '30px', fontWeight: '500', lineHeight: '1.6' }}>
        Este panel monitorea pasivamente tus variables y te avisa automáticamente mediante rutinas cronograma si detecta declaraciones de impuestos pendientes, anomalías graves contables o recordatorios clave.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {alertasSistema.length === 0 ? (
          <div style={{ padding: '30px', textAlign: 'center', backgroundColor: '#f1f5f9', borderRadius: '12px', color: '#64748b', fontWeight: '600', border: '1px dashed #cbd5e1' }}>No tienes notificaciones asíncronas pendientes en la cola del servidor.</div>
        ) : (
          alertasSistema.map(alerta => (
            <div key={alerta.id} style={{ padding: '24px', backgroundColor: '#fff', borderRadius: '12px', borderLeft: '4px solid #ef4444', borderTop: '1px solid #cbd5e1', borderRight: '1px solid #cbd5e1', borderBottom: '1px solid #cbd5e1', display: 'flex', gap: '20px', alignItems: 'flex-start', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <div style={{ backgroundColor: '#fee2e2', padding: '10px', borderRadius: '50%' }}>{Iconos.AlertaRojo}</div>
              <div style={{ flex: 1 }}>
                <strong style={{ color: '#0f172a', fontSize: '18px', display: 'block', marginBottom: '6px', fontWeight: '800' }}>{alerta.titulo}</strong>
                <p style={{ margin: '0', color: '#475569', fontSize: '15px', lineHeight: '1.6', fontWeight: '500' }}>{alerta.desc}</p>
              </div>
              <button style={{ backgroundColor: '#fff', color: '#ef4444', border: '2px solid #ef4444', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', transition: 'all 0.2s', boxShadow: '0 2px 4px rgba(239,68,68,0.1)' }} onClick={() => procesarAlerta(alerta.id)}>Firmar Recibido</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};