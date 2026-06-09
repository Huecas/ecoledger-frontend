import { css } from '../assets/utils/theme';

export const LoginPage = ({ setVista, formLogin, setFormLogin, manejarLogin }) => {
  return (
    <div style={css.authContainer}>
      <div style={css.authImageSide}></div>
      <div style={css.authFormSide}>
        <div style={{ maxWidth: '450px', width: '100%', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px', cursor: 'pointer' }} onClick={() => setVista('landing')}>
            <div style={{ backgroundColor: '#059669', color: '#fff', width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 'bold' }}>E</div>
            <h2 style={{ fontSize: '28px', margin: 0, fontWeight: '900', color: '#0f172a' }}>EcoLedger</h2>
          </div>
          
          <div style={{ textAlign: 'center', marginBottom: '35px' }}>
            <h3 style={{ fontSize: '28px', margin: '0 0 10px 0', color: '#64748b', fontWeight: '800' }}>Autenticación de Bóveda</h3>
            <p style={{ color: '#475569', margin: '0', fontSize: '15px', fontWeight: '500' }}>Establece conexión segura con tus registros de telemetría.</p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <label style={css.labelAuth}>Rol y Permisos de Cuenta</label>
            <select style={css.inputAuth} value={formLogin.rol} onChange={e => setFormLogin({...formLogin, rol: e.target.value})}>
              <option value="emprendedor">Emprendedor (Acceso a Consola de Microempresa)</option>
              <option value="admin">Contador / Administrador (Acceso Restringido T.I.)</option>
            </select>

            <label style={css.labelAuth}>Identificador de Red (Correo)</label>
            <input type="email" placeholder="usuario@correo.com" style={css.inputAuth} value={formLogin.correo} onChange={e => setFormLogin({...formLogin, correo: e.target.value})} />
            
            <label style={css.labelAuth}>Credencial Cifrada (Password)</label>
            <input type="password" placeholder="••••••••" style={css.inputAuth} value={formLogin.contrasena} onChange={e => setFormLogin({...formLogin, contrasena: e.target.value})} />
            
            {formLogin.rol === 'admin' && (
              <div style={{ backgroundColor: '#f1f5f9', padding: '15px', borderRadius: '10px', border: '1px solid #94a3b8', borderLeft: '4px solid #2563eb', marginBottom: '15px', textAlign: 'left' }}>
                <label style={{...css.labelAuth, color: '#1e3a8a', display: 'flex', alignItems: 'center', gap: '5px'}}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                  Token de Seguridad Dinámico (2FA)
                </label>
                <input 
                  type="text" 
                  placeholder="Ej. 123456" 
                  maxLength="6"
                  style={{...css.inputAuth, marginBottom: 0, textAlign: 'center', letterSpacing: '5px', fontSize: '18px', fontWeight: 'bold'}} 
                  value={formLogin.token2FA} 
                  onChange={e => setFormLogin({...formLogin, token2FA: e.target.value.replace(/\D/g, '')})} 
                />
                <span style={{fontSize: '12px', color: '#475569', marginTop: '8px', display: 'block', fontWeight: '500'}}>Ingresa el código temporal de 6 dígitos generado por tu aplicación autenticadora (Google Auth).</span>
              </div>
            )}
            
            <button style={{...css.btnPrincipal, width: '100%', marginTop: '10px'}} onClick={manejarLogin}>Establecer Conexión de Datos</button>
            
            <p style={{ marginTop: '25px', fontSize: '14px', color: '#64748b', fontWeight: '500' }}>¿Sin acceso autorizado? <span style={css.link} onClick={() => setVista('registro')}>Solicita una instancia nueva</span></p>
            <p style={{ marginTop: '15px', fontSize: '13px', color: '#94a3b8', cursor: 'pointer', fontWeight: 'bold' }} onClick={() => setVista('landing')}>← Finalizar intento de conexión</p>
          </div>
        </div>
      </div>
    </div>
  );
};