

export const FooterMenu = ({ setVista }) => {
  const linkStyle = { cursor: 'pointer', color: '#059669', fontWeight: 'bold', transition: 'opacity 0.2s' };
  return (
    <footer style={{ backgroundColor: '#fff', padding: '60px 8%', borderTop: '1px solid #cbd5e1' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '40px', marginBottom: '40px' }}>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', cursor: 'pointer' }} onClick={() => setVista('landing')}>
             <div style={{ backgroundColor: '#059669', color: '#fff', width: '24px', height: '24px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>E</div>
             <span style={{ color: '#0f172a', fontWeight: 'bold', fontSize: '18px' }}>EcoLedger</span>
          </div>
          <p style={{ color: '#475569', fontSize: '14px', lineHeight: '1.6' }}>Infraestructura contable y telemetría financiera diseñada para microempresas ecológicas y negocios sostenibles en México.</p>
        </div>
        <div style={{ flex: 1, minWidth: '150px' }}>
          <h4 style={{ color: '#0f172a', marginBottom: '15px', fontWeight: '800' }}>Comunidad</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', lineHeight: '2.5' }}>
            <li style={linkStyle} onClick={() => setVista('tutoriales')}>Tutoriales Operativos</li>
            <li style={linkStyle} onClick={() => setVista('foro')}>Foro de Desarrolladores</li>
          </ul>
        </div>
        <div style={{ flex: 1, minWidth: '150px' }}>
          <h4 style={{ color: '#0f172a', marginBottom: '15px', fontWeight: '800' }}>Servicios Core</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', lineHeight: '2.5' }}>
            <li style={linkStyle} onClick={() => setVista('suscripciones')}>Planes de Suscripción</li>
            <li style={linkStyle} onClick={() => setVista('soporte')}>Soporte Técnico</li>
            <li style={linkStyle} onClick={() => setVista('actualizaciones')}>Log de Actualizaciones</li>
            <li style={linkStyle} onClick={() => setVista('contador')}>Conoce al Equipo</li>
          </ul>
        </div>
        <div style={{ flex: 1, minWidth: '150px' }}>
          <h4 style={{ color: '#0f172a', marginBottom: '15px', fontWeight: '800' }}>Institucional</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', lineHeight: '2.5' }}>
            <li style={linkStyle} onClick={() => setVista('empresa')}>Nuestra Misión</li>
            <li style={linkStyle} onClick={() => setVista('legal')}>Legal y Privacidad</li>
          </ul>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #cbd5e1', paddingTop: '20px', textAlign: 'center', color: '#64748b', fontSize: '13px', fontWeight: '600' }}>
        © 2026 EcoLedger Inc. Todos los derechos reservados. Red de telemetría asegurada para el medio ambiente.
      </div>
    </footer>
  );
};