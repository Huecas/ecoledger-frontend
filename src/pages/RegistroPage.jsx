import { css } from '../assets/utils/theme';
import { Iconos } from '../assets/utils/icons';

export const RegistroPage = ({ 
  setVista, 
  formRegistro, 
  setFormRegistro, 
  manejarRegistro, 
  planPreseleccionado,
  mostrarPasarela,
  setMostrarPasarela,
  estadoPago,
  datosPago,
  setDatosPago,
  procesarPagoSimulado
}) => {
  return (
    <div style={css.authContainer}>
      <div style={css.authImageSide}></div>
      <div style={css.authFormSide}>
        <div style={{ maxWidth: '450px', width: '100%', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', margin: '0 0 10px 0', fontWeight: '900', color: '#0f172a' }}>Registro de Microempresa</h2>
          <p style={{ color: '#475569', marginBottom: '15px', fontWeight: '500' }}>
            Estás inicializando tu instancia operativa con el <strong style={{ color: '#059669', textTransform: 'uppercase' }}>Plan {planPreseleccionado}</strong>.
          </p>
          
          <label style={css.labelAuth}>Nombre de Persona Física / Emprendedor</label>
          <input type="text" placeholder="Ej. Juan Pérez" style={css.inputAuth} value={formRegistro.nombre} onChange={e => setFormRegistro({...formRegistro, nombre: e.target.value})} />
          
          <label style={css.labelAuth}>Correo Comercial o Institucional</label>
          <input type="email" placeholder="admin@ejemplo.com" style={css.inputAuth} value={formRegistro.correo} onChange={e => setFormRegistro({...formRegistro, correo: e.target.value})} />
          
          <div style={{ display: 'flex', gap: '15px' }}>
             <div style={{ flex: 1 }}>
               <label style={css.labelAuth}>Teléfono (Celular)</label>
               <input type="tel" placeholder="10 dígitos" style={css.inputAuth} value={formRegistro.telefono} onChange={e => setFormRegistro({...formRegistro, telefono: e.target.value})} />
             </div>
             <div style={{ flex: 1 }}>
               <label style={css.labelAuth}>RFC (Opcional en MVP)</label>
               <input type="text" placeholder="Ej. PEAJ900101XYZ" style={{...css.inputAuth, textTransform: 'uppercase'}} maxLength="13" value={formRegistro.rfc} onChange={e => setFormRegistro({...formRegistro, rfc: e.target.value})} />
             </div>
          </div>

          <label style={css.labelAuth}>Clave de Acceso Encriptada</label>
          <input type="password" placeholder="••••••••" style={css.inputAuth} value={formRegistro.contrasena} onChange={e => setFormRegistro({...formRegistro, contrasena: e.target.value})} />
          
          <label style={css.labelAuth}>Confirmar Clave de Acceso</label>
          <input type="password" placeholder="••••••••" style={css.inputAuth} value={formRegistro.confirmar} onChange={e => setFormRegistro({...formRegistro, confirmar: e.target.value})} />

          <button style={{...css.btnPrincipal, width: '100%', marginTop: '10px'}} onClick={manejarRegistro}>{planPreseleccionado === 'Premium' ? 'Continuar al Puente de Pago Seguro' : 'Inyectar Datos y Entrar'}</button>
          <p style={{ textAlign: 'center', marginTop: '25px', fontSize: '15px', fontWeight: '600', color: '#334155' }}>¿Credenciales previas registradas? <span style={css.link} onClick={() => setVista('login')}>Autentícate en este nodo</span></p>
        </div>
      </div>

      {/* MODAL DE PASARELA DE PAGO FLOTANTE (REGISTRO PREMIUM) */}
      {mostrarPasarela && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.9)', backdropFilter: 'blur(5px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
           <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '24px', width: '450px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', position: 'relative' }}>
             
             <button onClick={() => setMostrarPasarela(false)} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>{Iconos.Cerrar}</button>
             
             <h2 style={{ fontSize: '24px', color: '#0f172a', margin: '0 0 5px 0', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '10px' }}>{Iconos.Tarjeta} Transacción Cifrada</h2>
             <p style={{ color: '#475569', marginBottom: '25px', fontWeight: '500' }}>Activación del Módulo de <strong>Plan Premium ($199 MXN / mes)</strong>.</p>
             
             {estadoPago === 'espera' ? (
               <>
                 <label style={css.labelAuth}>Número de Tarjeta (Bin)</label>
                 <input type="text" placeholder="0000 0000 0000 0000" maxLength="19" style={{...css.inputAuth, letterSpacing: '2px', fontFamily: 'monospace'}} value={datosPago.numero} onChange={e => setDatosPago({...datosPago, numero: e.target.value})} />
                 
                 <label style={css.labelAuth}>Nombre del Titular de la Cuenta</label>
                 <input type="text" placeholder="Como aparece en el plástico" style={css.inputAuth} value={datosPago.nombre} onChange={e => setDatosPago({...datosPago, nombre: e.target.value})} />
                 
                 <div style={{ display: 'flex', gap: '15px' }}>
                   <div style={{ flex: 1 }}>
                     <label style={css.labelAuth}>Fecha de Vencimiento</label>
                     <input type="text" placeholder="MM/AA" maxLength="5" style={css.inputAuth} value={datosPago.vencimiento} onChange={e => setDatosPago({...datosPago, vencimiento: e.target.value})} />
                   </div>
                   <div style={{ flex: 1 }}>
                     <label style={css.labelAuth}>Código CVV de Seguridad</label>
                     <input type="password" placeholder="123" maxLength="4" style={css.inputAuth} value={datosPago.cvv} onChange={e => setDatosPago({...datosPago, cvv: e.target.value})} />
                   </div>
                 </div>
                 
                 <button style={{...css.btnPrincipal, width: '100%', marginTop: '10px'}} onClick={procesarPagoSimulado}>Autorizar Transferencia de $199 MXN</button>
                 <p style={{textAlign: 'center', fontSize: '12px', color: '#94a3b8', marginTop: '15px'}}>Interconexión protegida con cifrado TLS 1.3 de extremo a extremo y validación bancaria en tiempo real.</p>
               </>
             ) : estadoPago === 'cargando' ? (
               <div style={{ textAlign: 'center', padding: '40px 0' }}>
                 <div style={{ width: '40px', height: '40px', border: '4px solid #cbd5e1', borderTop: '4px solid #059669', borderRadius: '50%', margin: '0 auto 20px auto', animation: 'spin 1s linear infinite' }}></div>
                 <h3 style={{ color: '#0f172a' }}>Conectando con la API del banco...</h3>
                 <p style={{ color: '#64748b' }}>Por favor no interrumpas el flujo cerrando esta ventana.</p>
               </div>
             ) : (
               <div style={{ textAlign: 'center', padding: '40px 0' }}>
                 <div style={{ color: '#059669', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'center' }}>
                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="16 12 12 8 8 12"/><line x1="12" y1="16" x2="12" y2="8"/></svg>
                 </div>
                 <h3 style={{ color: '#059669', fontSize: '24px', fontWeight: '900' }}>¡Validación de Pago Exitosa!</h3>
                 <p style={{ color: '#475569' }}>Bienvenido al ecosistema completo Premium de EcoLedger. Inicializando módulos de auditoría...</p>
               </div>
             )}
           </div>
        </div>
      )}
      <style dangerouslySetInnerHTML={{__html: `@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}} />
    </div>
  );
};