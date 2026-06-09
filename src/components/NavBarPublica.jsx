

export const NavBarPublica = ({ setVista }) => (
  <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 8%', backgroundColor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.08)', position: 'sticky', top: 0, zIndex: 100 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => setVista('landing')}>
      <div style={{ backgroundColor: '#059669', color: '#fff', width: '35px', height: '35px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 'bold' }}>E</div>
      <h2 style={{ margin: 0, color: '#0f172a', fontWeight: '900', fontSize: '22px' }}>EcoLedger</h2>
    </div>
    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
      <span style={{ color: '#334155', fontWeight: '700', cursor: 'pointer', transition: 'color 0.2s' }} onClick={() => setVista('suscripciones')}>Planes y Precios</span>
      <span style={{ color: '#334155', fontWeight: '700', cursor: 'pointer', transition: 'color 0.2s' }} onClick={() => setVista('soporte')}>El Equipo</span>
      <button style={{ backgroundColor: 'transparent', border: 'none', color: '#334155', fontWeight: 'bold', cursor: 'pointer', fontSize: '15px' }} onClick={() => setVista('login')}>Iniciar Sesión</button>
      <button style={{ backgroundColor: '#059669', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '10px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 2px 4px rgba(5, 150, 105, 0.3)' }} onClick={() => setVista('registro')}>Probar Gratis</button>
    </div>
  </nav>
);