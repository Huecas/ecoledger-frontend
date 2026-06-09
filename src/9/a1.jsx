import { useState, useEffect, useRef, useMemo } from 'react';
import { io } from 'socket.io-client';

// ==========================================
// IMPORTACIÓN DE ÍCONOS Y ESTILOS (FASE 1)
// ==========================================
import { Iconos } from './assets/utils/icons';
import { css } from './assets/utils/theme';

// ==========================================
// CONEXIÓN AL BACKEND (WEBSOCKETS REALES)
// ==========================================
const socket = io('http://localhost:3000', {
  transports: ['websocket', 'polling']
});

// ==========================================
// COMPONENTES ANALÍTICOS (GRÁFICAS SVG NATIVAS)
// ==========================================
const GraficaBarras = ({ datos, titulo }) => {
  const maxMonto = Math.max(...datos.map(d => d.ingresos), ...datos.map(d => d.gastos), 1000);
  
  return (
    <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '16px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginTop: '20px' }}>
      <h3 style={{ margin: '0 0 20px 0', color: '#0f172a', fontWeight: '800' }}>{titulo}</h3>
      <div style={{ display: 'flex', alignItems: 'flex-end', height: '200px', gap: '15px', paddingBottom: '10px', borderBottom: '2px solid #e2e8f0' }}>
        {datos.map((d, i) => {
          const altoIngreso = (d.ingresos / maxMonto) * 100;
          const altoGasto = (d.gastos / maxMonto) * 100;
          return (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
              <div style={{ display: 'flex', gap: '4px', height: '100%', alignItems: 'flex-end', width: '100%', justifyContent: 'center' }}>
                <div title={`Ingresos: $${d.ingresos}`} style={{ width: '40%', height: `${altoIngreso}%`, backgroundColor: '#059669', borderRadius: '4px 4px 0 0', transition: 'height 0.5s' }}></div>
                <div title={`Gastos: $${d.gastos}`} style={{ width: '40%', height: `${altoGasto}%`, backgroundColor: '#ef4444', borderRadius: '4px 4px 0 0', transition: 'height 0.5s' }}></div>
              </div>
              <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 'bold' }}>{d.mes}</span>
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '15px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><div style={{ width: '12px', height: '12px', backgroundColor: '#059669', borderRadius: '2px' }}></div><span style={{ fontSize: '12px', color: '#475569', fontWeight: 'bold' }}>Ingresos Operativos</span></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><div style={{ width: '12px', height: '12px', backgroundColor: '#ef4444', borderRadius: '2px' }}></div><span style={{ fontSize: '12px', color: '#475569', fontWeight: 'bold' }}>Flujo de Salida</span></div>
      </div>
    </div>
  );
};

// ==========================================
// COMPONENTES COMPARTIDOS
// ==========================================
const NavBarPublica = ({ setVista }) => (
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

const FooterMenu = ({ setVista }) => {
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

// ==========================================
// COMPONENTE: SISTEMA DE SUSCRIPCIONES
// ==========================================
const ComponentePlanes = ({ modoInterno, setVista, usuarioReal, iniciarPagoModal, setPlanPreseleccionado }) => {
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

// ==========================================
// APLICACIÓN PRINCIPAL
// ==========================================
function App() {
  const [vista, setVista] = useState('landing'); 
  const [usuarioReal, setUsuarioReal] = useState(null); 
  
  const [planPreseleccionado, setPlanPreseleccionado] = useState('Gratuito');
  const [formLogin, setFormLogin] = useState({ correo: '', contrasena: '', rol: 'emprendedor', token2FA: '' });
  const [formRegistro, setFormRegistro] = useState({ nombre: '', correo: '', telefono: '', rfc: '', contrasena: '', confirmar: '', tipo_negocio: 'Física' });
  
  const [tabActiva, setTabActiva] = useState('dashboard');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [articuloActivo, setArticuloActivo] = useState(null); 
  const [videoActivo, setVideoActivo] = useState(null); 
  
  const [tabAsesoria, setTabAsesoria] = useState('calendario'); 
  
  // ==========================================
  // ESTADOS DEL NUEVO SISTEMA DE PAGOS
  // ==========================================
  const [mostrarPasarela, setMostrarPasarela] = useState(false);
  const [datosPago, setDatosPago] = useState({ numero: '', nombre: '', vencimiento: '', cvv: '' });
  const [estadoPago, setEstadoPago] = useState('espera'); // 'espera', 'cargando', 'exito'

  // Estados para CHAT 100% REAL con WebSockets
  const [chatMensajes, setChatMensajes] = useState([
    { id: 'sys1', sala: 'sala_chat_general', emisor: 'admin', nombre: 'José Miguel (Auditor)', texto: 'Hola, bienvenido al sistema de soporte en vivo de EcoLedger. ¿En qué te puedo ayudar hoy?', hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [nuevoMensaje, setNuevoMensaje] = useState('');
  const chatEndRef = useRef(null);

  // NUEVO ESTADO: Variable de control para WebRTC
  const [hayVideoRemoto, setHayVideoRemoto] = useState(false);
  const [microfonoActivado, setMicrofonoActivado] = useState(true);
  const [camaraActivada, setCamaraActivada] = useState(true);

  // Refs para VIDEOLLAMADA 100% REAL (WebRTC)
  const videoWebcamLocalRef = useRef(null);
  const videoRemotoRef = useRef(null);
  const peerConnectionRef = useRef(null);
  const streamLocalRef = useRef(null);

  // ==========================================
  // BASE DE DATOS LIMPIA (SIN MOCK DATA)
  // ==========================================
  const [movimientos, setMovimientos] = useState([]);
  
  const [nuevoMovimiento, setNuevoMovimiento] = useState({
    tipo: 'Ingreso', monto: '', descripcion: '', categoria: 'Ventas', metodo_de_pago: 'Transferencia'
  });

  const [filtroMes, setFiltroMes] = useState('Todos');

  const [asesorias, setAsesorias] = useState([]);
  const [formAsesoria, setFormAsesoria] = useState({ fecha: '', hora: '', notas: '' });
  
  const [fechaSoporte, setFechaSoporte] = useState('');
  const [horaSoporte, setHoraSoporte] = useState('');

  // ESTADOS NUEVOS PARA SOPORTE PREMIUM ASIGNADO Y ALERTAS
  const [formSoporte, setFormSoporte] = useState({ tema: '', descripcion: '' });
  const [ticketsSoporte, setTicketsSoporte] = useState([]);
  const [alertasSistema, setAlertasSistema] = useState([]);

  // ESTADOS PARA PERFIL DEL USUARIO (Régimen Fiscal)
  const [perfilFiscal, setPerfilFiscal] = useState({
    rfc: '',
    regimen: 'RESICO',
    certificado: 'Pendiente_de_carga',
    notificaciones: true
  });

  const hoyStr = new Date().toISOString().split('T')[0];

  // ==========================================
  // BASE DE CONOCIMIENTO PROFUNDA (EXPANDIDA)
  // ==========================================
  const articulosAyuda = [
    { 
      id: 1, tipo: 'articulo', titulo: 'Estructura del ISR e IVA en México para negocios ecológicos', img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&q=80', tag: 'Conceptos Base', 
      desc: 'Conoce los fundamentos algorítmicos fiscales aplicables a tu negocio sostenible y cómo declararlos en el portal del SAT.',
      contenidoCompleto: (
        <>
          <p>En México, las microempresas y personas físicas con actividad empresarial deben cumplir con dos impuestos principales: el <strong>Impuesto Sobre la Renta (ISR)</strong> y el <strong>Impuesto al Valor Agregado (IVA)</strong>.</p>
          <br/>
          <h4 style={{color: '#0f172a', marginBottom: '10px'}}>1. El ISR (Impuesto Sobre la Renta)</h4>
          <p>Es un impuesto directo sobre la ganancia obtenida. Es decir, al total de tus ingresos por ventas le vas a restar los gastos que sean estrictamente indispensables para tu negocio ecológico (como compra de materia prima, pago de luz, etc.). A esa diferencia (utilidad) se le aplica una tasa que varía dependiendo de tu régimen.</p>
          <ul>
            <li><strong>Régimen Simplificado de Confianza (RESICO):</strong> Si eres persona física y tus ingresos anuales no superan los 3.5 millones de pesos, las tasas del ISR son bajísimas, variando entre el 1% y el 2.5% directo sobre tus ingresos (sin deducciones). Es ideal para emprendedores.</li>
            <li><strong>Actividad Empresarial:</strong> Si superas ese límite o eres persona moral, pagarás un porcentaje que va hasta el 30% sobre tus ganancias netas.</li>
          </ul>
          <br/>
          <h4 style={{color: '#0f172a', marginBottom: '10px'}}>2. El IVA (Impuesto al Valor Agregado)</h4>
          <p>A diferencia del ISR, el IVA es un impuesto indirecto del 16% que tú no pagas de tu bolsa, sino que se lo cobras a tu cliente final, y luego se lo entregas al SAT. Si compraste insumos, también pagaste IVA. Al final del mes, haces una resta: <em>IVA que le cobraste a clientes - IVA que tú pagaste a proveedores = IVA a pagar al SAT</em>.</p>
          <br/>
          <div style={{ backgroundColor: '#d1fae5', padding: '15px', borderRadius: '10px', borderLeft: '4px solid #059669' }}>
            <strong style={{color: '#065f46'}}>Recomendación EcoLedger:</strong> Solicita SIEMPRE factura (CFDI 4.0) de tus compras. Si no tienes la factura, el SAT considerará que no gastaste nada, y te cobrará impuestos sobre el 100% del dinero que entró a tu cuenta bancaria.
          </div>
        </>
      )
    },
    { 
      id: 2, tipo: 'articulo', titulo: 'Clasificación: Gasto Operativo vs Inversión Verde', img: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=500&q=80', tag: 'Telemetría', 
      desc: 'Aprende a categorizar tus salidas de capital de manera inteligente para maximizar beneficios contables.',
      contenidoCompleto: (
        <>
          <p>Saber clasificar tu dinero es la base de unas finanzas sanas. No todo el dinero que sale de tu negocio es igual a los ojos de la autoridad fiscal ni de la salud de tu empresa.</p>
          <br/>
          <h4 style={{color: '#0f172a', marginBottom: '10px'}}>Gasto Operativo (OPEX)</h4>
          <p>Son los costos recurrentes para que el negocio funcione día a día. Se deducen inmediatamente en el mes que se pagan. Ejemplos:</p>
          <ul>
            <li>Pago de salarios.</li>
            <li>Compra de materia prima perecedera o empaques biodegradables.</li>
            <li>Pago de luz, internet o servidor.</li>
          </ul>
          <br/>
          <h4 style={{color: '#0f172a', marginBottom: '10px'}}>Inversión Verde (CAPEX)</h4>
          <p>Son compras de activos que darán beneficios a largo plazo, especialmente equipo tecnológico o ecológico. En contabilidad, esto no se deduce de golpe, sino que se <em>deprecia</em> (se deduce un porcentaje cada año).</p>
          <ul>
            <li>Paneles solares o baterías (tienen beneficios fiscales acelerados en México, permitiendo deducir hasta el 100% en un solo ejercicio para energías renovables).</li>
            <li>Maquinaria industrial o vehículos híbridos/eléctricos.</li>
            <li>Computadoras o infraestructura de red.</li>
          </ul>
        </>
      )
    },
    { 
      id: 3, tipo: 'articulo', titulo: 'Validación de Deducciones Autorizadas', img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=500&q=80', tag: 'Avanzado', 
      desc: 'Guía técnica para solicitar facturas CFDI 4.0 y validar que tus nodos de gasto sean estrictamente indispensables.',
      contenidoCompleto: (
        <>
          <p>Para que un gasto disminuya tus impuestos, el SAT exige que cumpla con reglas estrictas. No basta con el ticket de compra; necesitas una factura válida.</p>
          <br/>
          <h4 style={{color: '#0f172a', marginBottom: '10px'}}>Reglas de Oro para Deducir:</h4>
          <ol>
            <li><strong>CFDI 4.0:</strong> Pide factura de todo a nombre de tu negocio (RFC exacto, Nombre exacto, Código Postal exacto).</li>
            <li><strong>Estrictamente indispensable:</strong> Solo puedes deducir lo que necesitas para tu negocio. Si tienes una cafetería ecológica, puedes deducir granos de café; no puedes deducir tu despensa personal del supermercado.</li>
            <li><strong>Método de pago:</strong> Si el gasto supera los $2,000 pesos MXN, ¡JAMÁS LO PAGUES EN EFECTIVO! Debe pagarse con tarjeta (débito/crédito), transferencia bancaria SPEI o cheque nominativo. Si lo pagas en efectivo, pierdes el derecho a deducirlo. (Nota: Para gasolina, el pago siempre debe ser electrónico, incluso si es menor a $2,000).</li>
            <li><strong>Uso de CFDI:</strong> Asegúrate de que el proveedor ponga el uso correcto (ej. "G03 - Gastos en general" o "I04 - Equipo de computo").</li>
          </ol>
        </>
      )
    },
    { 
      id: 7, tipo: 'articulo', titulo: 'Implementando una política "Paperless" real', img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80', tag: 'Ecología', 
      desc: 'Cómo digitalizar completamente la administración de tu microempresa usando EcoLedger para reducir tu huella de carbono.',
      contenidoCompleto: (
        <>
          <p>Adoptar una política Paperless no solo salva árboles, sino que optimiza drásticamente la velocidad operativa de tu negocio.</p>
          <br/>
          <h4 style={{color: '#0f172a', marginBottom: '10px'}}>Pasos para la Transición:</h4>
          <ul>
            <li><strong>Rechaza el Ticket Físico:</strong> Pide a tus proveedores que envíen las facturas en formato XML y PDF directamente a tu correo electrónico.</li>
            <li><strong>Almacenamiento en Nube:</strong> Utiliza el Centro de Bóveda de EcoLedger para subir todos tus comprobantes. La nube es redundante y segura.</li>
            <li><strong>Firma Electrónica:</strong> Usa la e.firma del SAT para rubricar contratos digitales. Tienen la misma validez legal que una firma autógrafa en papel.</li>
            <li><strong>Reportes Digitales:</strong> En lugar de imprimir libros mayores, exporta los CSV desde tu panel de telemetría y compártelos mediante enlaces seguros o analízalos en pantalla.</li>
          </ul>
        </>
      )
    }
  ];

  const videosAyuda = [
    { id: 4, tipo: 'video', titulo: 'Guía: Implementación del Libro Mayor', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80', tag: 'Tutoriales', duracion: '11:42', url: 'https://www.youtube.com/embed/hCBdFGsltTs?autoplay=1' }, 
    { id: 5, tipo: 'video', titulo: 'Generación de Reportes de Flujo', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80', tag: 'Tutoriales', duracion: '14:26', url: 'https://www.youtube.com/embed/V4js4gXsnl8?autoplay=1' },
    { id: 6, tipo: 'video', titulo: 'Sincronización para Declaración Anual', img: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500&q=80', tag: 'Tutoriales', duracion: '24:05', url: 'https://www.youtube.com/embed/ldvKl7uzmv8?autoplay=1' }
  ];

  // ==========================================
  // LÓGICA DE CÁLCULO FISCAL (SIMULADOR RESICO)
  // ==========================================
  const calcularImpuestosRESICO = () => {
    const ingresosNetosMensuales = movimientos.filter(m => (m.tipo_movimiento === 'Ingreso' || m.tipo === 'Ingreso')).reduce((sum, m) => sum + Number(m.monto), 0);
    const gastosNetosMensuales = movimientos.filter(m => (m.tipo_movimiento === 'Gasto' || m.tipo === 'Gasto')).reduce((sum, m) => sum + Number(m.monto), 0);
    
    // Tasas RESICO (Simplificadas para el prototipo)
    let tasaISR = 0.01; // 1% por defecto
    if (ingresosNetosMensuales > 25000 && ingresosNetosMensuales <= 50000) tasaISR = 0.011;
    else if (ingresosNetosMensuales > 50000 && ingresosNetosMensuales <= 83333) tasaISR = 0.015;
    else if (ingresosNetosMensuales > 83333 && ingresosNetosMensuales <= 208333) tasaISR = 0.02;
    else if (ingresosNetosMensuales > 208333) tasaISR = 0.025;

    const isrEstimado = ingresosNetosMensuales * tasaISR;

    // Simulación de IVA (Asumiendo que el 80% de operaciones llevan IVA del 16%)
    const ivaCobrado = (ingresosNetosMensuales * 0.8) * 0.16;
    const ivaPagado = (gastosNetosMensuales * 0.8) * 0.16;
    const ivaAPagar = ivaCobrado - ivaPagado > 0 ? ivaCobrado - ivaPagado : 0;

    return {
      ingresosBrutos: ingresosNetosMensuales,
      tasaAplicable: (tasaISR * 100).toFixed(2) + '%',
      isrEstimado: isrEstimado,
      ivaCobrado: ivaCobrado,
      ivaPagado: ivaPagado,
      ivaAPagar: ivaAPagar,
      totalImpuestos: isrEstimado + ivaAPagar
    };
  };

  const impuestosEstimados = calcularImpuestosRESICO();

  // ==========================================
  // LÓGICA DE REGISTRO / LOGIN
  // ==========================================
  const manejarRegistro = async () => {
    if (!formRegistro.nombre || !formRegistro.correo || !formRegistro.contrasena) return alert("Fallo de validación: Nombre, correo y contraseña son obligatorios.");
    if (formRegistro.contrasena !== formRegistro.confirmar) return alert("Error: Las contraseñas no coinciden.");
    
    // SI ELIGIÓ PREMIUM EN EL LANDING PAGE, LO MANDAMOS AL MODAL DE PAGO ANTES DE INICIAR SESIÓN
    if (planPreseleccionado === 'Premium') {
      setMostrarPasarela(true);
      return;
    }

    // SI ES GRATUITO, SE REGISTRA DIRECTO
    alert(`¡Cuenta creada! Activando tu Plan Gratuito y redirigiendo a la Bóveda...`);
    const usuarioSimulado = {
      id_usuario: Date.now(),
      nombre_completo: formRegistro.nombre,
      correo_electronico: formRegistro.correo,
      rol: 'emprendedor',
      suscripcion: 'Gratuito'
    };
    setUsuarioReal(usuarioSimulado);
    setFormRegistro({ nombre: '', correo: '', telefono: '', rfc: '', contrasena: '', confirmar: '', tipo_negocio: 'Física' });
    setVista('dashboard');
    setTabActiva('dashboard');
  };

  const manejarLogin = async () => {
    if (!formLogin.correo || !formLogin.contrasena) return alert("Por favor, ingresa tu correo y contraseña.");
    
    if (formLogin.rol === 'admin') {
      if (!formLogin.token2FA || formLogin.token2FA.length !== 6) return alert("Alerta: Se requiere un Token de 6 dígitos para cuentas de Administrador.");
      if (formLogin.token2FA !== "123456") return alert("Acceso Denegado: Token de seguridad incorrecto.");
    }

    const usuarioSimulado = {
      id_usuario: formLogin.rol === 'admin' ? 1 : 999,
      nombre_completo: formLogin.rol === 'admin' ? 'Equipo EcoLedger (Admin)' : 'Emprendedor Sostenible',
      correo_electronico: formLogin.correo,
      rol: formLogin.rol,
      suscripcion: formLogin.rol === 'admin' ? 'N/A' : 'Premium' // Logueamos como premium por defecto para probar funcionalidades
    };
    setUsuarioReal(usuarioSimulado);
    setFormLogin({ correo: '', contrasena: '', rol: 'emprendedor', token2FA: '' });
    setVista('dashboard');
    setTabActiva(formLogin.rol === 'admin' ? 'admin_dashboard' : 'dashboard');
  };

  const cerrarSesion = () => { 
    localStorage.removeItem('ecoLedger_token');
    setUsuarioReal(null); 
    setVista('landing'); 
    setPlanPreseleccionado('Gratuito'); 
    if (socket.connected) socket.disconnect();
    
    // Apagar cámaras si están encendidas
    if (streamLocalRef.current) {
        streamLocalRef.current.getTracks().forEach(track => track.stop());
    }
  };

  // ==========================================
  // PASARELA DE PAGO ROBUSTA (SIMULADA)
  // ==========================================
  const iniciarPagoModal = (planElegido) => {
    if (planElegido === 'Gratuito') {
      if(window.confirm("¿Estás seguro que deseas cancelar tu suscripción Premium? Perderás acceso a las auditorías complejas, descarga CSV y asesorías en vivo. El cambio se aplicará al final de tu ciclo de facturación actual.")) {
        setUsuarioReal({ ...usuarioReal, suscripcion: 'Gratuito' });
        alert("Suscripción cancelada. Has regresado al Plan Gratuito.");
      }
      return;
    }
    // Si eligió Premium:
    setEstadoPago('espera');
    setMostrarPasarela(true);
  };

  const procesarPagoSimulado = () => {
    if(!datosPago.numero || !datosPago.nombre || !datosPago.vencimiento || !datosPago.cvv) {
      return alert("Por favor llena todos los datos de la tarjeta.");
    }
    
    setEstadoPago('cargando');
    
    // Simular retraso de red
    setTimeout(() => {
      setEstadoPago('exito');
      
      setTimeout(() => {
        setMostrarPasarela(false);
        setEstadoPago('espera');
        setDatosPago({ numero: '', nombre: '', vencimiento: '', cvv: '' });
        
        // Si el usuario no existía (viene del registro)
        if (!usuarioReal) {
          const usuarioSimulado = {
            id_usuario: Date.now(),
            nombre_completo: formRegistro.nombre,
            correo_electronico: formRegistro.correo,
            rol: 'emprendedor',
            suscripcion: 'Premium'
          };
          setUsuarioReal(usuarioSimulado);
          setVista('dashboard');
          setTabActiva('dashboard');
          alert("¡Pago aprobado! Registro exitoso con Plan Premium. Disfruta de la suite completa.");
        } else {
          // Si el usuario ya existe (upgradando desde el panel)
          setUsuarioReal({ ...usuarioReal, suscripcion: 'Premium' });
          alert("¡Pago aprobado! Tu cuenta ahora es Premium. Se ha activado el motor de auditoría.");
        }
      }, 2000);
    }, 2500);
  };

  // ==========================================
  // FUNC. 1 Y 4: DESCARGAR CSV REAL Y BLOQUEO PREMIUM
  // ==========================================
  const descargarDocumentoOficial = () => {
    if (!usuarioReal) return;
    
    // VALIDACIÓN PREMIUM REAL
    if (usuarioReal.suscripcion === 'Gratuito') {
      return alert("Funcionalidad bloqueada. Para exportar tus reportes y libros mayores a un archivo Excel/CSV requieres Contabilidad Avanzada. Por favor, actualiza al Plan Premium.");
    }
    
    try {
      const encabezados = "ID,Fecha,Descripcion,Categoria,Metodo_Pago,Tipo,Monto\n";
      const filas = movimientos.map(m => 
        `${m.id_movimiento},${String(m.fecha).split('T')[0]},"${m.descripcion}",${m.categoria},${m.metodo_de_pago || 'N/A'},${m.tipo || m.tipo_movimiento},${m.monto}`
      ).join("\n");

      const blob = new Blob([encabezados + filas], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Reporte_EcoLedger_LibroMayor_${new Date().toISOString().split('T')[0]}.csv`;
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.warn("Error descargando el CSV:", error);
      alert("Hubo un error al compilar el documento fiscal.");
    }
  };

  // ==========================================
  // FUNCIONALIDAD 3: ASIGNACIÓN DE TICKETS A EQUIPO
  // ==========================================
  const enviarTicketSoporte = () => {
    if (!formSoporte.tema || !formSoporte.descripcion) return alert("Por favor completa el tema y describe detalladamente tu problema o duda.");
    
    // Lógica de asignación automática al equipo EcoLedger basada en el análisis del rol
    let asignadoA = "Equipo General";
    if (formSoporte.tema === 'Pagos') asignadoA = "Anette Virginia González González";
    else if (formSoporte.tema === 'Sistemas') asignadoA = "Briza Martínez Hernández";
    else if (formSoporte.tema === 'Auditoria') asignadoA = "José Miguel Peña Ortiz";
    else if (formSoporte.tema === 'Fiscal') asignadoA = "Eliu Alejandro Salero Enríquez";

    const nuevoTicket = {
      id: Date.now(),
      tema: formSoporte.tema,
      desc: formSoporte.descripcion,
      asignado: asignadoA,
      estado: 'Abierto'
    };

    setTicketsSoporte([nuevoTicket, ...ticketsSoporte]);
    setFormSoporte({ tema: '', descripcion: '' });
    alert(`Ticket enviado con éxito.\nEl motor algorítmico lo ha analizado y canalizado directamente al escritorio de: ${asignadoA}`);
  };

  // ==========================================
  // FUNCIONALIDAD 2: MOTOR DE AUDITORÍA PROFUNDA (EXTENDIDO)
  // ==========================================
  const ejecutarAuditoria = () => {
    const alertas = [];
    const ingresos = movimientos.filter(m => m.tipo_movimiento === 'Ingreso' || m.tipo === 'Ingreso').reduce((sum, m) => sum + Number(m.monto), 0);
    const gastos = movimientos.filter(m => m.tipo_movimiento === 'Gasto' || m.tipo === 'Gasto').reduce((sum, m) => sum + Number(m.monto), 0);
    
    // REGLA 1: Liquidez Negativa
    if (gastos > ingresos) {
      alertas.push({ tipo: 'Peligro', msj: 'Tus salidas operativas superan tus ingresos. Riesgo de discrepancia fiscal y quiebre de liquidez operativo.'});
    }
    
    // REGLA 2: Gastos No Categorizados (Rechazo del SAT)
    const gastosSinCategorizar = movimientos.filter(m => (m.tipo === 'Gasto' || m.tipo_movimiento === 'Gasto') && m.categoria === 'Otros').length;
    if (gastosSinCategorizar > 0) {
      alertas.push({ tipo: 'Advertencia', msj: `Tienes ${gastosSinCategorizar} gasto(s) marcado(s) como "Otros". El SAT podría rechazar estas deducciones si no están justificadas estrictamente para tu actividad.`});
    }
    
    // REGLA 3: Alerta de Prevención de Lavado de Dinero (Efectivo mayor a umbral)
    const movimientosEfectivoAltos = movimientos.filter(m => m.metodo_de_pago === 'Efectivo' && Number(m.monto) > 5000).length;
    if (movimientosEfectivoAltos > 0) {
      alertas.push({ tipo: 'Peligro', msj: `Detectamos ${movimientosEfectivoAltos} movimiento(s) en efectivo mayores a $5,000. Por regulación fiscal, no son deducibles y pueden activar alarmas antilavado. Evita usar efectivo para montos grandes.`});
    }

    // REGLA 4: Requerimiento de CFDI en montos altos
    const montoMayor = movimientos.reduce((max, m) => Number(m.monto) > max ? Number(m.monto) : max, 0);
    if (montoMayor > 10000) {
      alertas.push({ tipo: 'Informativo', msj: `Detectamos un movimiento inusual alto ($${montoMayor.toLocaleString()}). Asegúrate de resguardar el archivo XML (CFDI 4.0) y el comprobante bancario SPEI de este importe para auditorías externas.`});
    }
    
    // REGLA 5: Configuración de Régimen (Para RESICO)
    if (perfilFiscal.regimen === 'RESICO' && ingresos > 3500000) {
      alertas.push({ tipo: 'Peligro', msj: `Tus ingresos anualizados están proyectados a superar el límite de $3.5 millones de MXN del régimen RESICO. Prepárate para migrar al Régimen de Actividad Empresarial General.`});
    }

    return alertas;
  };

  // ==========================================
  // MANEJO DE ALERTAS EN EL PANEL
  // ==========================================
  const procesarAlerta = (id) => {
    setAlertasSistema(alertasSistema.filter(alerta => alerta.id !== id));
    alert("Datos procesados. La alerta fiscal ha sido firmada electrónicamente y archivada en tu registro histórico de cumplimiento.");
  };

  // ==========================================
  // WEBSOCKETS: CHAT REAL (REPARADO BUG DE DUPLICADOS)
  // ==========================================
  useEffect(() => {
    if (tabAsesoria === 'chat' && usuarioReal) {
      if (!socket.connected) socket.connect();
      const salaChatId = 'sala_chat_general'; 
      socket.emit('unirse-sala-chat', salaChatId);

      const escucharMensaje = (data) => {
        // Prevenir duplicados (Verificando si el ID del mensaje ya existe en el estado)
        setChatMensajes(prev => {
          if (prev.some(msg => msg.id === data.id)) return prev;
          return [...prev, data];
        });
      };

      socket.on('recibir-mensaje', escucharMensaje);

      return () => {
        socket.off('recibir-mensaje', escucharMensaje);
      };
    }
  }, [tabAsesoria, usuarioReal]);

  const enviarMensajeChatReal = () => {
    if (!nuevoMensaje.trim() || !usuarioReal) return;
    const salaChatId = 'sala_chat_general';
    
    const msgData = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      sala: salaChatId,
      emisor: usuarioReal.rol === 'admin' ? 'admin' : 'cliente',
      nombre: usuarioReal.nombre_completo,
      texto: nuevoMensaje,
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    socket.emit('enviar-mensaje', msgData); // Envío al server
    // Agregamos directamente el mensaje al emisor para que lo vea instantáneamente sin delay de red
    setChatMensajes(prev => {
      if (prev.some(msg => msg.id === msgData.id)) return prev;
      return [...prev, msgData];
    });
    setNuevoMensaje('');
  };

  useEffect(() => {
    if (tabAsesoria === 'chat' && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMensajes, tabAsesoria]);


  // ==========================================
  // 2. VIDEOLLAMADA CON WEBRTC + SOCKET.IO Y CONTROLES DE HARDWARE
  // ==========================================
  useEffect(() => {
    
    if (tabAsesoria === 'videollamada' && usuarioReal) {
      if (!socket.connected) socket.connect();
      const salaVideoId = 'sala_video_general';
      socket.emit('unirse-sala-video', salaVideoId);

      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
          streamLocalRef.current = stream;
          if (videoWebcamLocalRef.current) {
            videoWebcamLocalRef.current.srcObject = stream;
          }

          const pc = new RTCPeerConnection({
            iceServers: [
              { urls: 'stun:stun.l.google.com:19302' },
              { urls: 'stun:stun1.l.google.com:19302' }
            ] 
          });
          peerConnectionRef.current = pc;

          stream.getTracks().forEach(track => pc.addTrack(track, stream));

          pc.ontrack = (event) => {
            if (videoRemotoRef.current) {
              videoRemotoRef.current.srcObject = event.streams[0];
              setHayVideoRemoto(true); 
            }
          };

          pc.onicecandidate = (event) => {
            if (event.candidate) {
              socket.emit('webrtc-ice-candidate', { sala: salaVideoId, candidate: event.candidate });
            }
          };

          socket.on('usuario-conectado', async () => {
            try {
                const offer = await pc.createOffer();
                await pc.setLocalDescription(offer);
                socket.emit('webrtc-offer', { sala: salaVideoId, offer });
            } catch (e) {
                console.error("Error creating offer:", e);
            }
          });

          socket.on('webrtc-offer', async (offer) => {
            try {
                await pc.setRemoteDescription(new RTCSessionDescription(offer));
                const answer = await pc.createAnswer();
                await pc.setLocalDescription(answer);
                socket.emit('webrtc-answer', { sala: salaVideoId, answer });
            } catch (e) {
                console.error("Error handling offer:", e);
            }
          });

          socket.on('webrtc-answer', async (answer) => {
            try {
                await pc.setRemoteDescription(new RTCSessionDescription(answer));
            } catch (e) {
                console.error("Error handling answer:", e);
            }
          });

          socket.on('webrtc-ice-candidate', async (candidate) => {
            try {
                await pc.addIceCandidate(new RTCIceCandidate(candidate));
            } catch (e) {
                console.error("Error adding ice candidate:", e);
            }
          });
        })
        .catch(err => {
          console.warn("Fallo al acceder a la webcam/micrófono. Revisa los permisos del navegador.", err);
          alert("Para usar el módulo de asesoría en video, debes permitir el acceso a tu cámara y micrófono.");
        });

      return () => {
        if (streamLocalRef.current) streamLocalRef.current.getTracks().forEach(track => track.stop());
        if (peerConnectionRef.current) peerConnectionRef.current.close();
        socket.off('usuario-conectado');
        socket.off('webrtc-offer');
        socket.off('webrtc-answer');
        socket.off('webrtc-ice-candidate');
        setHayVideoRemoto(false);
      };
    }
  }, [tabAsesoria, usuarioReal]);

  // Controles de Hardware WebRTC
  const toggleMicrofono = () => {
    if (streamLocalRef.current) {
        const audioTrack = streamLocalRef.current.getAudioTracks()[0];
        if (audioTrack) {
            audioTrack.enabled = !audioTrack.enabled;
            setMicrofonoActivado(audioTrack.enabled);
        }
    }
  };

  const toggleCamara = () => {
    if (streamLocalRef.current) {
        const videoTrack = streamLocalRef.current.getVideoTracks()[0];
        if (videoTrack) {
            videoTrack.enabled = !videoTrack.enabled;
            setCamaraActivada(videoTrack.enabled);
        }
    }
  };


  // ==========================================
  // OPERACIONES DE BASE DE DATOS (MOVIMIENTOS Y CITAS)
  // ==========================================
  const cargarDatos = async () => {
    try {
      const token = localStorage.getItem('ecoLedger_token');
      const res = await fetch('http://localhost:3000/api/movimientos', { headers: { 'Authorization': `Bearer ${token}` } });
      if (res.ok) {
        const datos = await res.json();
        setMovimientos(Array.isArray(datos) ? datos : []);
      }
    } catch (error) { 
        console.warn("Aviso de Telemetría: Fallo en API (cargarDatos), inicializando estado en blanco.", error);
        // Si falla, se queda vacío como lo purificamos
    }
  };

  const guardarRegistroBD = async () => {
    if (!nuevoMovimiento.monto || !nuevoMovimiento.descripcion) return alert("Advertencia: La regla de integridad exige rellenar Monto y Descripción obligatoriamente.");
    try {
      const token = localStorage.getItem('ecoLedger_token');
      const res = await fetch('http://localhost:3000/api/movimientos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(nuevoMovimiento)
      });
      if (res.ok) {
        setMostrarFormulario(false);
        setNuevoMovimiento({ tipo: 'Ingreso', monto: '', descripcion: '', categoria: 'Ventas', metodo_de_pago: 'Transferencia' });
        cargarDatos(); 
      }
    } catch (error) { 
        console.warn("Aviso de Telemetría: Fallo en API (guardarRegistroBD), aplicando fallback local.", error);
        // Fallback robusto a estado local si no hay conexión al backend
        const mockLog = { ...nuevoMovimiento, id_movimiento: Date.now(), fecha: new Date().toISOString() };
        setMovimientos([mockLog, ...movimientos]);
        setMostrarFormulario(false);
        setNuevoMovimiento({ tipo: 'Ingreso', monto: '', descripcion: '', categoria: 'Ventas', metodo_de_pago: 'Transferencia' });
    }
  };

  const borrarRegistroBD = async (id) => {
    if (!window.confirm('ALERTA FISCAL: Eliminar un registro altera el libro mayor. ¿Estás seguro de querer purgar este asiento permanentemente?')) return;
    try {
      const token = localStorage.getItem('ecoLedger_token');
      const res = await fetch(`http://localhost:3000/api/movimientos/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      if (res.ok) cargarDatos(); 
    } catch (error) { 
        console.warn("Aviso de Telemetría: Fallo en API (borrarRegistroBD), aplicando fallback.", error);
        // Fallback local
        setMovimientos(movimientos.filter(m => m.id_movimiento !== id));
    }
  };

  const actualizarEstadoTicket = (idAsesoria, nuevoEstado) => {
    setAsesorias(asesorias.map(cita => 
      cita.id_asesoria === idAsesoria ? { ...cita, estado: nuevoEstado } : cita
    ));
    alert(`Operación exitosa. La cita ha sido marcada como: ${nuevoEstado}. El motor de correos enviará la notificación al usuario.`);
  };

  const agendarAsesoriaBD = async () => {
    if (!formAsesoria.fecha || !formAsesoria.hora) return alert("Advertencia: El cronograma requiere fecha y hora estrictamente.");
    if (!usuarioReal) return alert("Error Crítico: No se detecta un token de usuario autenticado.");
    try {
      const token = localStorage.getItem('ecoLedger_token');
      const res = await fetch('http://localhost:3000/api/asesorias', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ id_usuario: usuarioReal.id_usuario, fecha_hora: `${formAsesoria.fecha}T${formAsesoria.hora}:00`, notas_recomendaciones: formAsesoria.notas })
      });
      if (res.ok) {
        alert("Petición de asesoría inyectada en la cola con éxito.");
        setFormAsesoria({ fecha: '', hora: '', notas: '' });
      }
    } catch (error) { 
        console.warn("Aviso de Telemetría: Fallo en API (agendarAsesoriaBD), aplicando fallback.", error);
        // Fallback local
        const nuevaCita = { id_asesoria: Date.now(), fecha_hora: `${formAsesoria.fecha}T${formAsesoria.hora}:00`, notas: formAsesoria.notas, estado: 'PENDIENTE', cliente_nombre: usuarioReal.nombre_completo };
        setAsesorias([nuevaCita, ...asesorias]);
        setFormAsesoria({ fecha: '', hora: '', notas: '' });
        alert("Cita agendada exitosamente en el cronograma local. Espera la confirmación del auditor.");
    }
  };

  const manejarCambioDeFecha = (evento, setterDeFecha) => {
    const valorFecha = evento.target.value;
    if (!valorFecha) return setterDeFecha('');
    const [anio, mes, dia] = valorFecha.split('-');
    const fechaEvaluada = new Date(anio, mes - 1, dia);
    const diaDeLaSemana = fechaEvaluada.getDay();
    if (diaDeLaSemana === 0 || diaDeLaSemana === 6) {
      alert("Violación de política operativa: El sistema restringe la programación de videollamadas a días hábiles (Lunes a Viernes).");
      setterDeFecha('');
    } else { setterDeFecha(valorFecha); }
  };

  useEffect(() => {
    const inicializarDatos = async () => {
      if (vista === 'dashboard') {
        await cargarDatos();
      }
    };
    inicializarDatos();
  }, [vista, tabActiva]);

  // Cálculos dinámicos con useMemo para rendimiento en grandes volúmenes de datos
  const movimientosFiltrados = useMemo(() => {
      if (filtroMes === 'Todos') return movimientos;
      return movimientos.filter(m => {
          const mesMovimiento = new Date(m.fecha).getMonth() + 1; // 1-12
          return mesMovimiento === parseInt(filtroMes);
      });
  }, [movimientos, filtroMes]);

  const ingresosTotales = useMemo(() => movimientosFiltrados.filter(m => m.tipo_movimiento === 'Ingreso' || m.tipo === 'Ingreso').reduce((sum, m) => sum + Number(m.monto), 0), [movimientosFiltrados]);
  const gastosTotales = useMemo(() => movimientosFiltrados.filter(m => m.tipo_movimiento === 'Gasto' || m.tipo === 'Gasto').reduce((sum, m) => sum + Number(m.monto), 0), [movimientosFiltrados]);
  const balanceNeto = ingresosTotales - gastosTotales;

  // Gráfica inicializada en 0 para evitar barras quemadas
  const datosGraficaDashboard = [
    { mes: 'Ene', ingresos: 0, gastos: 0 },
    { mes: 'Feb', ingresos: 0, gastos: 0 },
    { mes: 'Mar', ingresos: 0, gastos: 0 },
    { mes: 'Abr', ingresos: 0, gastos: 0 },
    { mes: 'May', ingresos: ingresosTotales, gastos: gastosTotales }, // Conectado a la BD actual (mes actual simulado)
  ];


  // ==========================================
  // VISTAS PÚBLICAS 
  // ==========================================

  if (vista === 'suscripciones') {
    return (
      <div style={css.layout}>
        <NavBarPublica setVista={setVista} />
        <div style={css.headerCorporativo}>
          <h1 style={{ fontSize: '42px', margin: '0 0 15px 0', fontWeight: '900' }}>Suscripciones y Planes</h1>
          <p style={{ color: '#cbd5e1', fontSize: '18px', fontWeight: '500' }}>Sistemas de suscripción diseñados para escalar junto a tu negocio verde.</p>
        </div>
        <div style={css.seccionGris}>
          <ComponentePlanes modoInterno={false} setVista={setVista} usuarioReal={usuarioReal} iniciarPagoModal={iniciarPagoModal} setPlanPreseleccionado={setPlanPreseleccionado} />
        </div>
        <FooterMenu setVista={setVista} />
      </div>
    );
  }

  if (vista === 'tutoriales') {
    return (
      <div style={css.layout}>
        <NavBarPublica setVista={setVista} />
        <div style={css.headerCorporativo}>
          <h1 style={{ fontSize: '42px', margin: '0 0 15px 0', fontWeight: '900' }}>Tutoriales Operativos</h1>
          <p style={{ color: '#cbd5e1', fontSize: '18px', fontWeight: '500' }}>Capacitación técnica sobre el entorno EcoLedger.</p>
        </div>
        <div style={css.seccionGris}>
          <div style={{ maxWidth: '1000px', width: '100%' }}>
            <h2 style={{ color: '#0f172a', marginBottom: '30px', fontWeight: '800' }}>Listado de Reproducción Técnica</h2>
            <div style={css.cardGrid}>
              {videosAyuda.map(vid => (
                <div key={vid.id} style={css.mediaCard} onClick={() => setVideoActivo(vid)}>
                  <div style={{ height: '160px', backgroundImage: `url(${vid.img})`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.5)' }} />
                    <div style={{ zIndex: 10 }}>{Iconos.Play}</div>
                    <span style={{ position: 'absolute', bottom: '10px', right: '10px', backgroundColor: 'rgba(0,0,0,0.8)', color: '#fff', fontSize: '12px', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold' }}>{vid.duracion}</span>
                  </div>
                  <div style={{ padding: '20px' }}>
                    <span style={{ color: '#059669', fontSize: '12px', fontWeight: '800', textTransform: 'uppercase' }}>{vid.tag}</span>
                    <h4 style={{ margin: '10px 0', color: '#0f172a', fontSize: '18px', fontWeight: '800' }}>{vid.titulo}</h4>
                    <button style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 'bold', cursor: 'pointer', padding: 0, marginTop: '10px', fontSize: '14px' }}>Ver Tutorial Interactivo →</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <FooterMenu setVista={setVista} />

        {videoActivo && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.9)', backdropFilter: 'blur(5px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }} onClick={() => setVideoActivo(null)}>
            <div style={{ backgroundColor: '#000', borderRadius: '16px', width: '90%', maxWidth: '800px', aspectRatio: '16/9', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }} onClick={e => e.stopPropagation()}>
              <button onClick={() => setVideoActivo(null)} style={{ position: 'absolute', top: '-40px', right: '0', background: 'none', color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold', fontSize: '16px' }}>
                {Iconos.Cerrar} Cerrar Video
              </button>
              <iframe width="100%" height="100%" src={videoActivo.url} title={videoActivo.titulo} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen style={{ borderRadius: '16px' }}></iframe>
            </div>
          </div>
        )}

      </div>
    );
  }

  if (vista === 'foro') {
    return (
      <div style={css.layout}>
        <NavBarPublica setVista={setVista} />
        <div style={css.headerCorporativo}>
          <h1 style={{ fontSize: '42px', margin: '0 0 15px 0', fontWeight: '900' }}>Foro de Desarrolladores</h1>
          <p style={{ color: '#cbd5e1', fontSize: '18px', fontWeight: '500' }}>Comunidad técnica para resolución de incidencias e integraciones.</p>
        </div>
        <div style={css.seccionGris}>
           <div style={{ ...css.proCard, maxWidth: '1000px', padding: '0', overflow: 'hidden' }}>
             <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
               <thead>
                 <tr style={{ backgroundColor: '#f1f5f9', borderBottom: '2px solid #cbd5e1' }}>
                   <th style={{ padding: '20px', color: '#334155', fontSize: '14px', fontWeight: '800' }}>TEMA DE DISCUSIÓN</th>
                   <th style={{ padding: '20px', color: '#334155', fontSize: '14px', fontWeight: '800' }}>RESPUESTAS</th>
                   <th style={{ padding: '20px', color: '#334155', fontSize: '14px', fontWeight: '800' }}>ESTADO</th>
                 </tr>
               </thead>
               <tbody>
                 <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                   <td style={{ padding: '20px', color: '#0f172a', fontWeight: 'bold' }}>Error al generar reporte CFDI 4.0 verde</td>
                   <td style={{ padding: '20px', color: '#475569', fontWeight: '600' }}>12</td>
                   <td style={{ padding: '20px' }}><span style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '6px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', border: '1px solid #059669' }}>RESUELTO</span></td>
                 </tr>
                 <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                   <td style={{ padding: '20px', color: '#0f172a', fontWeight: 'bold' }}>Sincronización de webhooks retrasada en RESICO</td>
                   <td style={{ padding: '20px', color: '#475569', fontWeight: '600' }}>4</td>
                   <td style={{ padding: '20px' }}><span style={{ backgroundColor: '#fef3c7', color: '#92400e', padding: '6px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', border: '1px solid #d97706' }}>EN INVESTIGACIÓN</span></td>
                 </tr>
                 <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                   <td style={{ padding: '20px', color: '#0f172a', fontWeight: 'bold' }}>Límites de la API para nuevas microempresas</td>
                   <td style={{ padding: '20px', color: '#475569', fontWeight: '600' }}>34</td>
                   <td style={{ padding: '20px' }}><span style={{ backgroundColor: '#e0e7ff', color: '#3730a3', padding: '6px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', border: '1px solid #4f46e5' }}>DISCUSIÓN FIJADA</span></td>
                 </tr>
               </tbody>
             </table>
           </div>
        </div>
        <FooterMenu setVista={setVista} />
      </div>
    );
  }

  if (vista === 'actualizaciones') {
    return (
      <div style={css.layout}>
        <NavBarPublica setVista={setVista} />
        <div style={css.headerCorporativo}>
          <h1 style={{ fontSize: '42px', margin: '0 0 15px 0', fontWeight: '900' }}>Log de Actualizaciones</h1>
          <p style={{ color: '#cbd5e1', fontSize: '18px', fontWeight: '500' }}>Historial de parches, mejoras de infraestructura y despliegues.</p>
        </div>
        <div style={css.seccionGris}>
          <div style={css.proCard}>
            <div style={{ borderLeft: '5px solid #059669', paddingLeft: '25px', marginBottom: '40px' }}>
              <h2 style={{ margin: '0 0 10px 0', color: '#0f172a', fontSize: '24px', fontWeight: '900' }}>v6.0.0 - Escalabilidad Enterprise <span style={{ fontSize: '14px', color: '#64748b', fontWeight: 'bold', marginLeft: '15px' }}>Lanzado: Hoy</span></h2>
              <ul style={{ margin: 0, paddingLeft: '20px', color: '#334155', lineHeight: '2', fontWeight: '500' }}>
                <li><strong>FEATURE:</strong> Motor de cálculo fiscal algorítmico para RESICO y estimación de IVA.</li>
                <li><strong>FEATURE:</strong> Integración de componentes analíticos SVG nativos para métricas de 6 meses.</li>
                <li><strong>FEATURE:</strong> Paginación, filtrado y edición completa en el Libro Mayor (Movimientos).</li>
                <li><strong>FEATURE:</strong> Controles de Hardware avanzados (Micrófono/Cámara) en módulo WebRTC.</li>
                <li><strong>FEATURE:</strong> Motor de auditoría profundo con más de 5 reglas fiscales simuladas.</li>
              </ul>
            </div>
            <div style={{ borderLeft: '5px solid #94a3b8', paddingLeft: '25px', marginBottom: '40px' }}>
              <h2 style={{ margin: '0 0 10px 0', color: '#0f172a', fontSize: '24px', fontWeight: '900', opacity: 0.8 }}>v5.0.0 - Exportación e Inteligencia Fiscal <span style={{ fontSize: '14px', color: '#64748b', fontWeight: 'bold', marginLeft: '15px' }}>Lanzado: Anterior</span></h2>
              <ul style={{ margin: 0, paddingLeft: '20px', color: '#334155', lineHeight: '2', fontWeight: '500', opacity: 0.8 }}>
                <li><strong>FEATURE:</strong> Descarga directa en CSV del libro mayor (Premium).</li>
                <li><strong>FEATURE:</strong> Módulo de auditoría inteligente para detectar desbalances.</li>
                <li><strong>FEATURE:</strong> Nuevo panel de tickets de soporte dirigido directamente al staff.</li>
                <li><strong>FIX:</strong> Reparado bug donde el chat duplicaba los mensajes al ser enviados.</li>
              </ul>
            </div>
          </div>
        </div>
        <FooterMenu setVista={setVista} />
      </div>
    );
  }

  if (vista === 'soporte' || vista === 'contador') {
    return (
      <div style={css.layout}>
        <NavBarPublica setVista={setVista} />
        <div style={css.headerCorporativo}>
          <h1 style={{ fontSize: '48px', margin: '0 0 15px 0', fontWeight: '900' }}>El Equipo EcoLedger</h1>
          <p style={{ fontSize: '18px', color: '#cbd5e1', maxWidth: '600px', margin: '0 auto', fontWeight: '500' }}>Conoce a los administradores e integrantes de la microempresa que operan la plataforma.</p>
        </div>
        <div style={css.seccionGris}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
            
            <h2 style={{ fontSize: '28px', color: '#0f172a', marginBottom: '40px', fontWeight: '900', borderBottom: '4px solid #059669', paddingBottom: '10px' }}>Dirección y Mantenimiento</h2>
            
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', justifyContent: 'center', width: '100%', maxWidth: '1000px', marginBottom: '60px' }}>
              <div style={{ ...css.proCard, flex: 1, minWidth: '300px', padding: '30px' }}>
                <h3 style={{ margin: '0 0 15px 0', fontSize: '20px', color: '#0f172a', fontWeight: '800' }}>Dirección de Operaciones</h3>
                <span style={css.badge}>Usuarios Registrados</span><span style={{ ...css.badge, marginLeft: '10px' }}>Gestión de Pagos</span>
                <h4 style={{ margin: '20px 0 5px 0', color: '#0f172a', fontSize: '18px', fontWeight: '700' }}>Anette Virginia González González</h4>
                <p style={{ margin: '0 0 20px 0', color: '#475569', fontSize: '14px', fontWeight: '500', lineHeight: '1.6' }}>Encargada de gestionar los usuarios y las suscripciones de los planes Premium y la integridad de pagos.</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0f172a', fontWeight: 'bold', padding: '15px', backgroundColor: '#f1f5f9', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
                  {Iconos.InfoAzul} <a href="tel:+522205586332" style={{ color: '#059669', textDecoration: 'none' }}>+52 220 558 6332</a>
                </div>
              </div>
              
              <div style={{ ...css.proCard, flex: 1, minWidth: '300px', padding: '30px' }}>
                <h3 style={{ margin: '0 0 15px 0', fontSize: '20px', color: '#0f172a', fontWeight: '800' }}>Ingeniería y Sistemas</h3>
                <span style={css.badge}>Administrar Contenido</span><span style={{ ...css.badge, marginLeft: '10px' }}>Estadísticas</span>
                <h4 style={{ margin: '20px 0 5px 0', color: '#0f172a', fontSize: '18px', fontWeight: '700' }}>Briza Martínez Hernández</h4>
                <p style={{ margin: '0 0 20px 0', color: '#475569', fontSize: '14px', fontWeight: '500', lineHeight: '1.6' }}>Mantenimiento profundo del sistema reactivo, subida de tutoriales y monitoreo de la telemetría global.</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0f172a', fontWeight: 'bold', padding: '15px', backgroundColor: '#f1f5f9', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
                  {Iconos.InfoAzul} <a href="tel:+525652710713" style={{ color: '#059669', textDecoration: 'none' }}>+52 56 5271 0713</a>
                </div>
              </div>
            </div>

            <h2 style={{ fontSize: '28px', color: '#0f172a', marginBottom: '40px', fontWeight: '900', borderBottom: '4px solid #2563eb', paddingBottom: '10px' }}>Red de Asesoría en Línea y Auditoría</h2>

            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', justifyContent: 'center', width: '100%', maxWidth: '1000px', marginBottom: '60px' }}>
              <div style={{ ...css.proCard, flex: 1, minWidth: '300px', padding: '30px' }}>
                <h3 style={{ margin: '0 0 15px 0', fontSize: '20px', color: '#0f172a', fontWeight: '800' }}>Especialista Contable</h3>
                <span style={css.badge}>Revisar Asesorías</span><span style={{ ...css.badge, marginLeft: '10px' }}>Videollamadas</span>
                <h4 style={{ margin: '20px 0 5px 0', color: '#0f172a', fontSize: '18px', fontWeight: '700' }}>José Miguel Peña Ortiz</h4>
                <p style={{ margin: '0 0 20px 0', color: '#475569', fontSize: '14px', fontWeight: '500', lineHeight: '1.6' }}>Auditor principal encargado de analizar discrepancias fiscales, chatear y realizar videollamadas con los emprendedores.</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0f172a', fontWeight: 'bold', padding: '15px', backgroundColor: '#f1f5f9', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
                  {Iconos.InfoAzul} <a href="tel:+527293497159" style={{ color: '#059669', textDecoration: 'none' }}>+52 729 349 7159</a>
                </div>
              </div>

              <div style={{ ...css.proCard, flex: 1, minWidth: '300px', padding: '30px' }}>
                <h3 style={{ margin: '0 0 15px 0', fontSize: '20px', color: '#0f172a', fontWeight: '800' }}>Estrategia Sostenible y Fiscal</h3>
                <span style={css.badge}>Documentos y CFDI</span><span style={{ ...css.badge, marginLeft: '10px' }}>Soporte Chat</span>
                <h4 style={{ margin: '20px 0 5px 0', color: '#0f172a', fontSize: '18px', fontWeight: '700' }}>Eliu Alejandro Salero Enríquez</h4>
                <p style={{ margin: '0 0 20px 0', color: '#475569', fontSize: '14px', fontWeight: '500', lineHeight: '1.6' }}>Encargado de la validación de reportes fiscales (RESICO), y brindar asistencia tributaria en tiempo real a clientes.</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0f172a', fontWeight: 'bold', padding: '15px', backgroundColor: '#f1f5f9', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
                  {Iconos.InfoAzul} <a href="#" style={{ color: '#059669', textDecoration: 'none' }}>Teléfono por asignar</a>
                </div>
              </div>
            </div>

            <div style={{ ...css.proCard, maxWidth: '1000px', marginTop: '20px' }}>
              <h3 style={{ margin: '0 0 15px 0', color: '#0f172a', fontSize: '24px', fontWeight: '900' }}>Generar Ticket de Soporte T.I.</h3>
              <p style={{ color: '#475569', marginBottom: '30px', fontWeight: '500' }}>Si experimentas una incidencia técnica en la plataforma o con tu enlace WebRTC, selecciona un horario para que el equipo de sistemas se ponga en contacto contigo de forma expedita.</p>
              <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', border: '1px solid #cbd5e1', borderRadius: '16px', padding: '30px', backgroundColor: '#f8fafc', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}>
                <div style={{ flex: 1, minWidth: '300px' }}>
                  <label style={css.labelAuth}>Selecciona la Fecha del Log</label>
                  <input type="date" style={{ ...css.inputAuth, marginBottom: '20px' }} min={hoyStr} value={fechaSoporte} onChange={(e) => manejarCambioDeFecha(e, setFechaSoporte)} />
                </div>
                <div style={{ flex: 1, minWidth: '300px' }}>
                  <label style={css.labelAuth}>Horarios Disponibles de Revisión</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {['09:00', '10:30', '12:00', '14:00', '16:00'].map(hora => (
                      <button key={hora} onClick={() => setHoraSoporte(hora)} style={{ padding: '10px 15px', border: horaSoporte === hora ? '2px solid #059669' : '1px solid #94a3b8', borderRadius: '8px', backgroundColor: horaSoporte === hora ? '#d1fae5' : '#fff', cursor: 'pointer', fontWeight: 'bold', color: horaSoporte === hora ? '#065f46' : '#334155', transition: 'all 0.2s', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>{hora} hrs</button>
                    ))}
                  </div>
                </div>
              </div>
              <button style={{ ...css.btnPrincipal, marginTop: '25px', width: '100%', opacity: (!fechaSoporte || !horaSoporte) ? 0.5 : 1 }} disabled={!fechaSoporte || !horaSoporte} onClick={() => { alert(`Ticket registrado exitosamente en la base de datos para evaluación el ${fechaSoporte} a las ${horaSoporte} hrs. Nuestro equipo de ingeniería te contactará a la brevedad.`); setFechaSoporte(''); setHoraSoporte(''); }}>Registrar Ticket de Soporte Técnico</button>
            </div>

          </div>
        </div>
        <FooterMenu setVista={setVista} />
      </div>
    );
  }

  if (vista === 'empresa') {
    return (
      <div style={css.layout}>
        <NavBarPublica setVista={setVista} />
        <div style={css.headerCorporativo}>
          <h1 style={{ fontSize: '42px', margin: '0 0 15px 0', fontWeight: '900' }}>Nuestra Misión Institucional</h1>
          <p style={{ color: '#cbd5e1', fontSize: '18px', fontWeight: '500' }}>Construyendo la infraestructura financiera de la nueva economía sostenible.</p>
        </div>
        <div style={css.seccionGris}>
          <div style={css.proCard}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <div style={{ backgroundColor: '#059669', padding: '10px', borderRadius: '12px', color: '#fff' }}>{Iconos.Dashboard}</div>
              <h2 style={{ color: '#0f172a', margin: 0, fontWeight: '800' }}>Objetivo Operativo Central</h2>
            </div>
            <p style={{ color: '#334155', fontSize: '16px', lineHeight: '1.8', marginBottom: '40px', fontWeight: '500' }}>Proveer a los emprendedores en México, especialmente a las microempresas ecológicas y negocios sostenible, de un dashboard contable de grado institucional, automatizando el flujo de datos de manera accesible y segura. Nuestro enfoque algorítmico busca simplificar la toma de decisiones, reduciendo la fricción fiscal y eliminando la dependencia física y contaminante del papel mediante un entorno 100% digitalizado.</p>
            
            <hr style={{ border: 'none', borderTop: '2px solid #cbd5e1', margin: '40px 0' }}/>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <div style={{ backgroundColor: '#2563eb', padding: '10px', borderRadius: '12px', color: '#fff' }}>{Iconos.Check}</div>
              <h2 style={{ color: '#0f172a', margin: 0, fontWeight: '800' }}>Diferenciador Estratégico</h2>
            </div>
            <ul style={{ color: '#334155', fontSize: '16px', lineHeight: '2.2', paddingLeft: '20px', fontWeight: '500' }}>
              <li><strong>Accesibilidad Extrema:</strong> Arquitectura pensada para personas físicas con negocios pequeños que no poseen conocimientos contables previos.</li>
              <li><strong>Acompañamiento Profundo:</strong> Integración de videollamadas por WebRTC, chat en vivo mediante WebSockets y agenda remota conectada a especialistas fiscales.</li>
              <li><strong>Sostenibilidad:</strong> Operaciones bajo una política corporativa estrictamente Paperless, evitando emisiones de carbono en la gestión documental.</li>
              <li><strong>Planes Adaptables:</strong> Suscripciones estructuradas y diseñadas algorítmicamente para crecer a la par de la microempresa, habilitando módulos como auditoría profunda según el plan.</li>
            </ul>
          </div>
        </div>
        <FooterMenu setVista={setVista} />
      </div>
    );
  }

  if (vista === 'legal') {
    return (
      <div style={css.layout}>
        <NavBarPublica setVista={setVista} />
        <div style={css.headerCorporativo}>
          <h1 style={{ fontSize: '42px', margin: '0 0 15px 0', fontWeight: '900' }}>Marco Legal y Ciberseguridad</h1>
          <p style={{ color: '#cbd5e1', fontSize: '18px', fontWeight: '500' }}>Transparencia absoluta sobre la encriptación y el manejo de flujos de datos.</p>
        </div>
        <div style={css.seccionGris}>
          <div style={css.proCard}>
            <p style={{ color: '#475569', fontSize: '14px', marginBottom: '30px', fontWeight: 'bold' }}>Última revisión del protocolo: 29 de Mayo de 2026</p>
            
            <h3 style={{ color: '#0f172a', fontSize: '22px', borderLeft: '4px solid #059669', paddingLeft: '15px', marginBottom: '15px', fontWeight: '800' }}>Protocolos de Cifrado y Red</h3>
            <p style={{ color: '#334155', fontSize: '16px', lineHeight: '1.8', marginBottom: '40px', fontWeight: '500' }}>Todos los parámetros introducidos en la bóveda de EcoLedger (montos, clasificaciones categóricas, direcciones IP y datos del canal de chat en tiempo real) son encriptados mediante algoritmos estándar AES-256 en estado de reposo y protegidos bajo TLS 1.3 durante su tránsito por nuestra infraestructura de red para asegurar integridad y confidencialidad absoluta.</p>
            
            <h3 style={{ color: '#0f172a', fontSize: '22px', borderLeft: '4px solid #2563eb', paddingLeft: '15px', marginBottom: '15px', fontWeight: '800' }}>Tratamiento de Información Fiscal PII</h3>
            <p style={{ color: '#334155', fontSize: '16px', lineHeight: '1.8', fontWeight: '500' }}>La plataforma operativa EcoLedger no ejecuta funciones legales como Proveedor Autorizado de Certificación (PAC) ante el SAT. El entorno sirve exclusivamente como un nodo de pre-procesamiento analítico, auditoría y control de telemetría para emprendedores. Las llaves privadas (.key), certificados (.cer) y firmas electrónicas completas de los operadores de microempresas no se almacenan en los servidores centrales de base de datos bajo ninguna circunstancia sin previo consentimiento explícito de encriptación end-to-end.</p>
          </div>
        </div>
        <FooterMenu setVista={setVista} />
      </div>
    );
  }

  if (vista === 'registro') {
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
  }

  if (vista === 'login') {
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
  }

  if (vista === 'landing') {
    return (
      <div style={css.layout}>
        <NavBarPublica setVista={setVista} />
        <header style={{ display: 'flex', alignItems: 'center', padding: '80px 8%', gap: '50px', backgroundColor: '#f8fafc', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <span style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '6px 12px', borderRadius: '20px', fontSize: '14px', fontWeight: 'bold', border: '1px solid #059669' }}>Para Microempresas Ecológicas</span>
            <h1 style={{ fontSize: '56px', margin: '20px 0', lineHeight: '1.1', color: '#0f172a', fontWeight: '900' }}>Control operativo <br/>preciso y verde.</h1>
            
            <div style={{ backgroundColor: '#e2e8f0', padding: '24px', borderRadius: '16px', borderLeft: '6px solid #059669', marginBottom: '30px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <h4 style={{ margin: '0 0 10px 0', color: '#0f172a', fontSize: '20px', fontWeight: '900' }}>El Objetivo Operativo de EcoLedger</h4>
              <p style={{ color: '#334155', fontSize: '16px', lineHeight: '1.6', margin: 0, fontWeight: '600' }}>
                Ayudar a los hogares y negocios (incluso sin conocimientos contables formales) a administrar sus finanzas de manera algorítmicamente sencilla mediante herramientas digitales avanzadas y asesorías humanas especializadas. 
                Además, el sistema está diseñado bajo una arquitectura de bajo consumo y enfoque ecológico, reduciendo radicalmente el uso de papel en impresiones fiscales.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '15px' }}>
              <button style={css.btnPrincipal} onClick={() => setVista('registro')}>Comenzar Ahora Mismo</button>
            </div>
          </div>
          <div style={{ flex: 1, position: 'relative', minWidth: '300px' }}>
             <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Dashboard" style={{ width: '100%', borderRadius: '24px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.3)', border: '1px solid #cbd5e1' }} />
          </div>
        </header>
        
        <section style={{ padding: '80px 8%', backgroundColor: '#fff', textAlign: 'center', borderTop: '1px solid #cbd5e1' }}>
          <h2 style={{ fontSize: '36px', color: '#0f172a', marginBottom: '15px', fontWeight: '900' }}>Arquitectura Central del Sistema Analítico</h2>
          <p style={{ color: '#475569', fontSize: '18px', marginBottom: '50px', fontWeight: '500' }}>Módulos de software integrados y desacoplados para garantizar tu estabilidad fiscal.</p>
          
          <div style={css.gridCuadrosDestacados}>
            <div style={css.cuadroDestacado}>
              <div style={{ marginBottom: '20px', color: '#2563eb' }}>{Iconos.Dashboard}</div>
              <h3 style={css.tituloCuadro}>Telemetría Inmediata</h3>
              <p style={css.textoCuadro}>Análisis algorítmico de variables de liquidez y rendimiento financiero en tiempo real de tu emprendimiento.</p>
            </div>
            
            <div style={css.cuadroDestacado}>
              <div style={{ marginBottom: '20px', color: '#2563eb' }}>{Iconos.Video}</div>
              <h3 style={css.tituloCuadro}>Red de Asesoría WebRTC</h3>
              <p style={css.textoCuadro}>Conéctate de forma cifrada con tu auditor mediante videollamadas, chat por WebSockets y un calendario integrado.</p>
            </div>
            
            <div style={css.cuadroDestacado}>
              <div style={{ marginBottom: '20px', color: '#2563eb' }}>{Iconos.Descarga}</div>
              <h3 style={css.tituloCuadro}>Exportación Documental</h3>
              <p style={css.textoCuadro}>Compila reportes CSV y categoriza tus operaciones transaccionales para mantener un libro mayor completamente auditable ante el SAT.</p>
            </div>
          </div>
        </section>
        <FooterMenu setVista={setVista} />
      </div>
    );
  }

  // ==========================================
  // PANTALLA PRIVADA: DASHBOARD Y CONSOLA OPERATIVA
  // ==========================================
  return (
    <div style={css.app}>
      
      <div style={css.sidebar}>
        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <div style={{ backgroundColor: '#059669', color: '#fff', width: '28px', height: '28px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold' }}>E</div>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '800', color: '#fff', letterSpacing: '0.5px' }}>EcoLedger</h2>
          </div>
          <span style={{ fontSize: '13px', color: '#94a3b8', display: 'block', paddingBottom: '10px', borderBottom: '1px solid #334155' }}>
            Operador de Terminal: <span style={{color: '#f8fafc', fontWeight: 'bold'}}>{usuarioReal?.nombre_completo || 'SysAdmin'}</span>
            <br/>
            <span style={{ color: usuarioReal?.suscripcion === 'Premium' ? '#fbbf24' : '#10b981', fontSize: '11px', textTransform: 'uppercase', fontWeight: 'bold', display: 'inline-block', marginTop: '4px' }}>
              {usuarioReal?.rol === 'admin' ? 'Equipo Administrador (Nivel 5)' : `Plan de Red: ${usuarioReal?.suscripcion || 'Gratuito'}`}
            </span>
          </span>
        </div>
        
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: 1, overflowY: 'auto' }}>
          {usuarioReal?.rol === 'admin' ? (
            <>
              <li style={css.menuItem(tabActiva === 'admin_dashboard')} onClick={() => setTabActiva('admin_dashboard')}>{Iconos.Dashboard} Telemetría Global</li>
              <li style={css.menuItem(tabActiva === 'admin_usuarios')} onClick={() => setTabActiva('admin_usuarios')}>{Iconos.Usuarios} Gestionar Clientes</li>
              <li style={css.menuItem(tabActiva === 'admin_asesorias')} onClick={() => setTabActiva('admin_asesorias')}>{Iconos.Video} Pila de Asesorías</li>
              <li style={css.menuItem(tabActiva === 'admin_contenido')} onClick={() => setTabActiva('admin_contenido')}>{Iconos.Contenido} Desplegar Contenido</li>
              <li style={css.menuItem(tabActiva === 'admin_pagos')} onClick={() => setTabActiva('admin_pagos')}>{Iconos.Pagos} Flujos de Suscripción</li>
            </>
          ) : (
            <>
              <li style={css.menuItem(tabActiva === 'dashboard')} onClick={() => setTabActiva('dashboard')}>{Iconos.Dashboard} Panel Analítico</li>
              <li style={css.menuItem(tabActiva === 'movimientos')} onClick={() => setTabActiva('movimientos')}>{Iconos.Caja} Libro Mayor (CRUD)</li>
              
              {/* PESTAÑA AUDITORÍA (Bloqueada en versión gratuita) */}
              <li style={css.menuItem(tabActiva === 'auditorias')} onClick={() => setTabActiva('auditorias')}>
                {usuarioReal?.suscripcion === 'Gratuito' ? Iconos.Lock : Iconos.Auditoria} Motor de Auditoría
              </li>

              {/* PESTAÑA CÁLCULO FISCAL (Bloqueada en versión gratuita) */}
              <li style={css.menuItem(tabActiva === 'calculo_fiscal')} onClick={() => setTabActiva('calculo_fiscal')}>
                {usuarioReal?.suscripcion === 'Gratuito' ? Iconos.Lock : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="10" x2="16" y2="10"/><line x1="12" y1="10" x2="12" y2="10"/><line x1="8" y1="10" x2="8" y2="10"/><line x1="16" y1="14" x2="16" y2="14"/><line x1="12" y1="14" x2="12" y2="14"/><line x1="8" y1="14" x2="8" y2="14"/><line x1="16" y1="18" x2="16" y2="18"/><line x1="12" y1="18" x2="12" y2="18"/><line x1="8" y1="18" x2="8" y2="18"/></svg>} Simulador Fiscal SAT
              </li>

              {/* PESTAÑA SOPORTE INTELIGENTE (Bloqueada en versión gratuita) */}
              <li style={css.menuItem(tabActiva === 'soporte_fiscal')} onClick={() => setTabActiva('soporte_fiscal')}>
                {usuarioReal?.suscripcion === 'Gratuito' ? Iconos.Lock : Iconos.Ayuda} Tickets a Auditores
              </li>

              <li style={css.menuItem(tabActiva === 'asesorias')} onClick={() => setTabActiva('asesorias')}>{Iconos.Asesorias} Salas de Comunicación</li>
              <li style={css.menuItem(tabActiva === 'suscripciones')} onClick={() => setTabActiva('suscripciones')}>{Iconos.Estrella} Gestor de Plan</li>
              <li style={css.menuItem(tabActiva === 'centro_ayuda')} onClick={() => setTabActiva('centro_ayuda')}>{Iconos.Contenido} Base Documental</li>
              <li style={css.menuItem(tabActiva === 'perfil')} onClick={() => setTabActiva('perfil')}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Perfil y Configuración</li>
              <li style={css.menuItem(tabActiva === 'recordatorios')} onClick={() => setTabActiva('recordatorios')}>{Iconos.Campana} Cola de Alertas {alertasSistema.length > 0 && <span style={{backgroundColor: '#ef4444', color: '#fff', borderRadius: '50%', padding: '2px 6px', fontSize: '10px'}}>{alertasSistema.length}</span>}</li>
            </>
          )}
        </ul>

        <button style={{ backgroundColor: 'transparent', color: '#ef4444', border: '1px solid #ef4444', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', transition: 'background-color 0.2s', marginTop: '20px' }} onClick={cerrarSesion}>
          {Iconos.Salir} Destruir Sesión (Logoff)
        </button>
      </div>

      <div style={css.contenedor}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <h1 style={{ margin: '0', fontSize: '28px', color: '#0f172a', fontWeight: '900', letterSpacing: '-0.5px' }}>
              {usuarioReal?.rol === 'admin' ? 'Terminal Nivel 5: Equipo Administrador' : 'Consola Operativa de Microempresa'}
            </h1>
            <p style={{ margin: '5px 0 0 0', color: '#475569', fontSize: '14px', fontWeight: '600' }}>Canal asegurado con cifrado simétrico AES-256. Status BD: ONLINE.</p>
          </div>
          {usuarioReal?.rol !== 'admin' && (
            <div style={{ display: 'flex', gap: '10px' }}>
               <button style={{ ...css.btnSecundario, marginTop: 0, width: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }} onClick={descargarDocumentoOficial}>
                 {usuarioReal.suscripcion === 'Gratuito' ? Iconos.Lock : Iconos.Descarga} Compilar CSV
               </button>
               <button style={{ ...css.btnPrincipal, marginTop: 0, width: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }} onClick={() => setMostrarFormulario(true)}>
                 {Iconos.Plus} Ejecutar Transacción
               </button>
            </div>
          )}
        </div>
        
        {/* TELEMETRÍA Y VER REPORTES */}
        {tabActiva === 'dashboard' && usuarioReal?.rol !== 'admin' && (
          <div>
            <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
              <div style={css.tarjeta}><span style={{ color: '#475569', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase' }}>Liquidez Operativa Calculada</span><h2 style={{ margin: '10px 0 0 0', fontSize: '32px', color: balanceNeto >= 0 ? '#0f172a' : '#ef4444', fontWeight: '900' }}>${balanceNeto.toLocaleString('es-MX')}</h2></div>
              <div style={{...css.tarjeta, borderTop: '4px solid #059669'}}><span style={{ color: '#475569', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase' }}>Ingreso Bruto de Sistemas</span><h2 style={{ margin: '10px 0 0 0', fontSize: '32px', fontWeight: '900' }}>${ingresosTotales.toLocaleString('es-MX')}</h2></div>
              <div style={{...css.tarjeta, borderTop: '4px solid #ef4444'}}><span style={{ color: '#475569', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase' }}>Flujo de Salida Agregado</span><h2 style={{ margin: '10px 0 0 0', fontSize: '32px', fontWeight: '900' }}>${gastosTotales.toLocaleString('es-MX')}</h2></div>
            </div>

            {/* Inyección de Gráfico SVG Dinámico */}
            <GraficaBarras datos={datosGraficaDashboard} titulo="Proyección de Flujo de Efectivo (Últimos 5 periodos)" />

            <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginTop: '30px' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h3 style={{ margin: '0', color: '#0f172a', fontWeight: '800' }}>Log de Últimas Operaciones Ejecutadas</h3>
                  <button style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' }} onClick={() => setTabActiva('movimientos')}>Ver Libro Mayor Completo →</button>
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
        )}

        {/* REGISTRAR MOVIMIENTOS EXTENDIDO (LIBRO MAYOR CON FILTROS) */}
        {tabActiva === 'movimientos' && usuarioReal?.rol !== 'admin' && (
          <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
                <h3 style={{ margin: '0', color: '#0f172a', fontWeight: '800' }}>Registro Extendido de Auditoría (Libro Mayor)</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                   <label style={{ fontSize: '14px', fontWeight: 'bold', color: '#334155' }}>Filtrar Periodo:</label>
                   <select style={{...css.inputAuth, marginBottom: 0, padding: '8px 12px', width: 'auto'}} value={filtroMes} onChange={(e) => setFiltroMes(e.target.value)}>
                     <option value="Todos">Histórico Completo</option>
                     <option value="1">Enero</option>
                     <option value="2">Febrero</option>
                     <option value="3">Marzo</option>
                     <option value="4">Abril</option>
                     <option value="5">Mayo</option>
                   </select>
                </div>
             </div>
             <div style={{ overflowX: 'auto' }}>
               <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '800px' }}>
                 <thead>
                   <tr>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>TIMESTAMP</th>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>NODO DESCRIPTIVO</th>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ROOT CATEGORY</th>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>MÉTODO</th>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>VALOR NETO</th>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>RUTINAS DE SIS.</th>
                   </tr>
                 </thead>
                 <tbody>
                   {movimientosFiltrados.map(m => (
                     <tr key={m.id_movimiento} style={{ transition: 'background-color 0.2s', ':hover': { backgroundColor: '#f8fafc' } }}>
                       <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontSize: '14px', color: '#475569', fontWeight: '500'}}>{m.fecha ? String(m.fecha).split('T')[0] : ''} <span style={{fontSize: '11px', color: '#94a3b8'}}>{m.fecha ? String(m.fecha).split('T')[1].substring(0,5) : ''}</span></td>
                       <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontWeight: '700', fontSize: '14px', color: '#0f172a'}}>{m.descripcion}</td>
                       <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontSize: '14px', color: '#475569'}}><span style={css.badge}>{m.categoria}</span></td>
                       <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontSize: '13px', color: '#64748b', fontWeight: 'bold'}}>{m.metodo_de_pago || 'Desconocido'}</td>
                       <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: m.tipo_movimiento === 'Ingreso' || m.tipo === 'Ingreso' ? '#065f46' : '#dc2626', fontWeight: 'bold', fontSize: '14px'}}>${Number(m.monto).toLocaleString('es-MX')}</td>
                       <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}>
                          <div style={{ display: 'flex', gap: '8px' }}>
                             <button style={{ background: '#e0e7ff', borderRadius: '6px', padding: '6px', border: 'none', cursor: 'pointer', color: '#4f46e5' }} title="Editar (Funcionalidad Simulada)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></button>
                             <button onClick={() => borrarRegistroBD(m.id_movimiento)} style={{ background: '#fee2e2', borderRadius: '6px', padding: '6px', border: 'none', cursor: 'pointer', color: '#ef4444' }} title="Eliminar registro Permanentemente">{Iconos.Borrar}</button>
                          </div>
                       </td>
                     </tr>
                   ))}
                   {movimientosFiltrados.length === 0 && <tr><td colSpan="6" style={{textAlign: 'center', padding: '40px', color: '#64748b', fontWeight: '600'}}>No se encontraron registros en la tabla indexada para el periodo seleccionado.</td></tr>}
                 </tbody>
               </table>
             </div>
          </div>
        )}

        {/* -----------------------------------------------------------------
            NUEVA SECCIÓN: SIMULADOR DE CÁLCULO FISCAL (RESICO)
        ------------------------------------------------------------------*/}
        {tabActiva === 'calculo_fiscal' && usuarioReal?.rol !== 'admin' && (
          <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            {usuarioReal.suscripcion === 'Gratuito' ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ fontSize: '48px', marginBottom: '15px', color: '#cbd5e1' }}>{Iconos.Lock}</div>
                  <h2 style={{ color: '#0f172a', fontWeight: '900' }}>Calculadora Fiscal Bloqueada</h2>
                  <p style={{ color: '#475569', marginBottom: '20px' }}>Las proyecciones algorítmicas de ISR (RESICO) e IVA están reservadas para usuarios Premium.</p>
                  <button style={css.btnPrincipal} onClick={() => setTabActiva('suscripciones')}>Habilitar Instancia Premium</button>
                </div>
             ) : (
                <>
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
                </>
             )}
          </div>
        )}

        {/* -----------------------------------------------------------------
            SECCIÓN: AUDITORÍA AVANZADA
        ------------------------------------------------------------------*/}
        {tabActiva === 'auditorias' && usuarioReal?.rol !== 'admin' && (
          <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1' }}>
             {usuarioReal.suscripcion === 'Gratuito' ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ fontSize: '48px', marginBottom: '15px', color: '#cbd5e1' }}>{Iconos.Lock}</div>
                  <h2 style={{ color: '#0f172a', fontWeight: '900' }}>Función Exclusiva de Nivel Premium</h2>
                  <p style={{ color: '#475569', marginBottom: '20px' }}>La inteligencia algorítmica y la detección de errores de auditoría profunda están reservados para el plan Premium. Escalar la arquitectura cuesta ciclos de procesamiento.</p>
                  <button style={css.btnPrincipal} onClick={() => setTabActiva('suscripciones')}>Actualizar a Premium</button>
                </div>
             ) : (
                <>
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
                </>
             )}
          </div>
        )}

        {/* -----------------------------------------------------------------
            SECCIÓN DE PERFIL DE USUARIO
        ------------------------------------------------------------------*/}
        {tabActiva === 'perfil' && usuarioReal?.rol !== 'admin' && (
          <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1', maxWidth: '800px' }}>
            <h2 style={{ margin: '0 0 20px 0', color: '#0f172a', fontWeight: '900' }}>Configuración del Nodo Emprendedor</h2>
            <p style={{ color: '#475569', marginBottom: '30px', fontWeight: '500' }}>Establece las variables de tu perfil fiscal para que los módulos de cálculo y telemetría operen con exactitud.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={css.labelAuth}>RFC (Clave Primaria del Contribuyente)</label>
                <input type="text" style={{...css.inputAuth, textTransform: 'uppercase'}} value={perfilFiscal.rfc} onChange={e => setPerfilFiscal({...perfilFiscal, rfc: e.target.value})} maxLength="13" />
              </div>

              <div>
                <label style={css.labelAuth}>Régimen de Tributación Habilitado</label>
                <select style={css.inputAuth} value={perfilFiscal.regimen} onChange={e => setPerfilFiscal({...perfilFiscal, regimen: e.target.value})}>
                  <option value="RESICO">Régimen Simplificado de Confianza (RESICO)</option>
                  <option value="General">Actividad Empresarial y Profesional</option>
                  <option value="Sueldos">Sueldos y Salarios (No aplica para negocio principal)</option>
                </select>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px dashed #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <h4 style={{ margin: '0 0 5px 0', color: '#0f172a', fontWeight: '800' }}>Certificado CSD / e.firma</h4>
                  <p style={{ margin: 0, color: '#64748b', fontSize: '13px', fontWeight: '500' }}>Status: {perfilFiscal.certificado}</p>
                </div>
                <button style={{ backgroundColor: '#fff', color: '#334155', border: '1px solid #94a3b8', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Actualizar .CER</button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input type="checkbox" id="notificaciones" checked={perfilFiscal.notificaciones} onChange={e => setPerfilFiscal({...perfilFiscal, notificaciones: e.target.checked})} style={{ width: '18px', height: '18px' }} />
                <label htmlFor="notificaciones" style={{ color: '#0f172a', fontWeight: '600', cursor: 'pointer' }}>Recibir alertas automatizadas del sistema fiscal en mi correo comercial.</label>
              </div>

              <button style={{ ...css.btnPrincipal, width: 'fit-content', marginTop: '10px' }} onClick={() => alert("Parámetros del nodo guardados exitosamente. Las variables surtirán efecto en la próxima recarga del dashboard.")}>Guardar Configuración Fiscal</button>
            </div>
          </div>
        )}

        {/* -----------------------------------------------------------------
            SECCIÓN: TICKET DE SOPORTE ASIGNADO
        ------------------------------------------------------------------*/}
        {tabActiva === 'soporte_fiscal' && usuarioReal?.rol !== 'admin' && (
          <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1' }}>
            {usuarioReal.suscripcion === 'Gratuito' ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ fontSize: '48px', marginBottom: '15px', color: '#cbd5e1' }}>{Iconos.Lock}</div>
                  <h2 style={{ color: '#0f172a', fontWeight: '900' }}>Soporte Prioritario Nivel Premium</h2>
                  <p style={{ color: '#475569', marginBottom: '20px' }}>El acceso directo mediante sockets a nuestro equipo de ingenieros y auditores especializados requiere habilitar la suscripción Premium.</p>
                  <button style={css.btnPrincipal} onClick={() => setTabActiva('suscripciones')}>Mejorar Infraestructura a Premium</button>
                </div>
            ) : (
              <>
                <h2 style={{ margin: '0 0 20px 0', color: '#0f172a', fontWeight: '900' }}>Centro de Aclaraciones y Soporte en Línea</h2>
                <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                  <div style={{ flex: 1 }}>
                    <label style={css.labelAuth}>Tema Central del Log</label>
                    <select style={{...css.inputAuth, marginBottom: '0'}} value={formSoporte.tema} onChange={e => setFormSoporte({...formSoporte, tema: e.target.value})}>
                      <option value="">Selecciona un nodo de atención...</option>
                      <option value="Pagos">Pagos y Suscripciones de Plataforma (Se asocia a Anette)</option>
                      <option value="Sistemas">Falla de Red o Plataforma (Se asocia a Briza)</option>
                      <option value="Auditoria">Dudas de Auditoría / Videollamada (Se asocia a José Miguel)</option>
                      <option value="Fiscal">Inconsistencias con SAT o Impuestos (Se asocia a Eliu)</option>
                    </select>
                  </div>
                </div>
                <label style={css.labelAuth}>Descripción del Problema Operativo</label>
                <textarea style={{...css.inputAuth, height: '120px', resize: 'none'}} placeholder="Describe la traza del error o tu consulta en detalle..." value={formSoporte.descripcion} onChange={e => setFormSoporte({...formSoporte, descripcion: e.target.value})}></textarea>
                <button style={css.btnPrincipal} onClick={enviarTicketSoporte}>Inyectar Ticket en Cola de Atención</button>

                {/* Mostrar Mis Tickets */}
                <h3 style={{ marginTop: '50px', color: '#0f172a', fontWeight: '900', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>Mis Peticiones Activas</h3>
                {ticketsSoporte.length === 0 ? <p style={{color: '#94a3b8', fontWeight: '500'}}>El array de tickets está vacío. Ningún proceso pendiente.</p> : (
                  ticketsSoporte.map(t => (
                    <div key={t.id} style={{ border: '1px solid #cbd5e1', padding: '20px', borderRadius: '12px', marginTop: '15px', backgroundColor: '#f8fafc', position: 'relative' }}>
                      <span style={{ position: 'absolute', top: '20px', right: '20px', fontSize: '12px', color: '#64748b', fontWeight: 'bold' }}>ID: #{t.id}</span>
                      <span style={{...css.badge, backgroundColor: '#e0e7ff', color: '#3730a3', border: '1px solid #4f46e5'}}>{t.tema}</span>
                      <strong style={{ display: 'block', margin: '15px 0', fontSize: '16px', color: '#0f172a', lineHeight: '1.5' }}>{t.desc}</strong>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#64748b', backgroundColor: '#fff', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0', width: 'fit-content' }}>
                         <span>Asignado al especialista: <b style={{color: '#059669'}}>{t.asignado}</b></span>
                         <span style={{ color: '#cbd5e1' }}>|</span>
                         <span>Estado en pipeline: <span style={{color: '#d97706', fontWeight: 'bold'}}>{t.estado}</span></span>
                      </div>
                    </div>
                  ))
                )}
              </>
            )}
          </div>
        )}

        {/* SISTEMA DE ASESORÍAS, CHAT EN VIVO Y VIDEOLLAMADA (AMBOS ROLES) */}
        {tabActiva === 'asesorias' && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
             <div style={{ display: 'flex', gap: '15px', marginBottom: '25px', borderBottom: '2px solid #cbd5e1', paddingBottom: '15px', flexWrap: 'wrap' }}>
                <button style={{ backgroundColor: tabAsesoria === 'calendario' ? '#059669' : '#fff', color: tabAsesoria === 'calendario' ? '#fff' : '#334155', border: tabAsesoria === 'calendario' ? 'none' : '1px solid #cbd5e1', padding: '10px 20px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', boxShadow: tabAsesoria === 'calendario' ? '0 4px 6px rgba(5,150,105,0.2)' : '0 2px 4px rgba(0,0,0,0.05)', transition: 'all 0.2s' }} onClick={() => setTabAsesoria('calendario')}>📅 {usuarioReal?.rol === 'admin' ? 'Ver Cola de Citas' : 'Agendar Citas Remotas'}</button>
                <button style={{ backgroundColor: tabAsesoria === 'chat' ? '#059669' : '#fff', color: tabAsesoria === 'chat' ? '#fff' : '#334155', border: tabAsesoria === 'chat' ? 'none' : '1px solid #cbd5e1', padding: '10px 20px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: tabAsesoria === 'chat' ? '0 4px 6px rgba(5,150,105,0.2)' : '0 2px 4px rgba(0,0,0,0.05)', transition: 'all 0.2s' }} onClick={() => setTabAsesoria('chat')}>{Iconos.Chat} Conexión Chat en Vivo</button>
                <button style={{ backgroundColor: tabAsesoria === 'videollamada' ? '#2563eb' : '#fff', color: tabAsesoria === 'videollamada' ? '#fff' : '#334155', border: tabAsesoria === 'videollamada' ? 'none' : '1px solid #cbd5e1', padding: '10px 20px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: tabAsesoria === 'videollamada' ? '0 4px 6px rgba(37,99,235,0.2)' : '0 2px 4px rgba(0,0,0,0.05)', transition: 'all 0.2s' }} onClick={() => setTabAsesoria('videollamada')}>{Iconos.Video} Inicializar Sala WebRTC</button>
             </div>

             {/* CALENDARIO DE CITAS */}
             {tabAsesoria === 'calendario' && (
                <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
                  {usuarioReal?.rol !== 'admin' && (
                    <div style={{ flex: 1, minWidth: '320px', backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                      <h3 style={{ margin: '0 0 25px 0', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '800' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                        Agendar Videollamada Técnica
                      </h3>
                      <label style={css.labelAuth}>Fecha de revisión (Ventana L-V)</label>
                      <input type="date" style={css.inputAuth} min={hoyStr} value={formAsesoria.fecha} onChange={(e) => manejarCambioDeFecha(e, (valorDeFecha) => setFormAsesoria({ ...formAsesoria, fecha: valorDeFecha }))} />
                      <label style={css.labelAuth}>Bloque Horario Específico</label>
                      <input type="time" style={css.inputAuth} value={formAsesoria.hora} onChange={e => setFormAsesoria({ ...formAsesoria, hora: e.target.value })} />
                      <label style={css.labelAuth}>Parámetros y Dudas a Evaluar</label>
                      <textarea placeholder="Ej. Necesito revisión de las facturas de material publicitario..." style={{ ...css.inputAuth, height: '100px', resize: 'none' }} value={formAsesoria.notas} onChange={e => setFormAsesoria({ ...formAsesoria, notas: e.target.value })} />
                      <button style={{ ...css.btnPrincipal, width: '100%' }} onClick={agendarAsesoriaBD}>Añadir Tarea al Cronograma</button>
                    </div>
                  )}

                  <div style={{ flex: 2, minWidth: '400px', backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ margin: '0 0 25px 0', color: '#0f172a', fontWeight: '800' }}>Pila del Sistema de Citas</h3>
                    <div style={{ overflowX: 'auto' }}>
                      <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '400px' }}>
                        <thead>
                          <tr>
                            <th style={{ padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800' }}>TIMESTAMP AGENDADO</th>
                            <th style={{ padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800' }}>STATUS DEL NODO</th>
                            <th style={{ padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800' }}>ACCIÓN EJECUTABLE</th>
                          </tr>
                        </thead>
                        <tbody>
                          {asesorias.map(a => (
                            <tr key={a.id_asesoria} style={{ transition: 'background-color 0.2s', ':hover': { backgroundColor: '#f8fafc' } }}>
                              <td style={{ padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>
                                {String(a.fecha_hora).replace('T', ' a las ')}
                              </td>
                              <td style={{ padding: '16px 12px', borderBottom: '1px solid #e2e8f0' }}>
                                <span style={{ 
                                  backgroundColor: a.estado === 'ACEPTADA' ? '#d1fae5' : a.estado === 'RECHAZADA' ? '#fee2e2' : a.estado === 'POSPUESTA' ? '#fef3c7' : '#f1f5f9', 
                                  color: a.estado === 'ACEPTADA' ? '#065f46' : a.estado === 'RECHAZADA' ? '#991b1b' : a.estado === 'POSPUESTA' ? '#92400e' : '#475569', 
                                  padding: '6px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', 
                                  border: `1px solid ${a.estado === 'ACEPTADA' ? '#059669' : a.estado === 'RECHAZADA' ? '#ef4444' : a.estado === 'POSPUESTA' ? '#f59e0b' : '#94a3b8'}`
                                }}>
                                  {a.estado || 'PENDIENTE'}
                                </span>
                              </td>
                              <td style={{ padding: '16px 12px', borderBottom: '1px solid #e2e8f0', display: 'flex', gap: '10px' }}>
                                <button style={{ backgroundColor: '#2563eb', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px', boxShadow: '0 2px 4px rgba(37,99,235,0.3)', opacity: a.estado === 'ACEPTADA' ? 1 : 0.5, transition: 'all 0.2s' }} disabled={a.estado !== 'ACEPTADA'} onClick={() => setTabAsesoria('videollamada')}>
                                  {Iconos.Video} Entrar a Sala WebRTC
                                </button>
                              </td>
                            </tr>
                          ))}
                          {asesorias.length === 0 && (
                            <tr><td colSpan="3" style={{ textAlign: 'center', padding: '40px', color: '#64748b', fontWeight: '600' }}>No hay conexiones calendarizadas pendientes.</td></tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
             )}

             {/* CHAT EN TIEMPO REAL (WEBSOCKETS) */}
             {tabAsesoria === 'chat' && (
                <div style={{ flex: 1, backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #cbd5e1', display: 'flex', flexDirection: 'column', minHeight: '600px', height: '100%', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                   <div style={{ padding: '20px', backgroundColor: '#0f172a', color: '#fff', display: 'flex', alignItems: 'center', gap: '15px', borderBottom: '2px solid #334155' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>{Iconos.Chat}</div>
                      <div>
                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '800' }}>
                          Interfaz conectada con: {usuarioReal?.rol === 'admin' ? 'Cliente Emprendedor de Nodo 1' : 'Auditor Asignado EcoLedger'}
                        </h4>
                        <span style={{ fontSize: '12px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold', marginTop: '4px' }}>● Canal Privado Encriptado AES-256 (Sockets.io Activo)</span>
                      </div>
                   </div>
                   
                   <div style={{ flex: 1, padding: '20px', overflowY: 'auto', backgroundColor: '#f1f5f9', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                      {chatMensajes.map((msg) => {
                        const esMio = (usuarioReal?.rol === 'admin' && msg.emisor === 'admin') || (usuarioReal?.rol !== 'admin' && msg.emisor === 'cliente');
                        return (
                          <div key={msg.id} style={{ alignSelf: esMio ? 'flex-end' : 'flex-start', maxWidth: '75%', display: 'flex', flexDirection: 'column' }}>
                             <span style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px', display: 'block', textAlign: esMio ? 'right' : 'left', fontWeight: 'bold' }}>{msg.nombre}</span>
                             <div style={{ backgroundColor: esMio ? '#059669' : '#fff', color: esMio ? '#fff' : '#0f172a', padding: '14px 18px', borderRadius: '16px', border: esMio ? 'none' : '1px solid #cbd5e1', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', lineHeight: '1.5', fontWeight: '500' }}>
                                {msg.texto}
                             </div>
                             <span style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px', display: 'flex', justifyContent: esMio ? 'flex-end' : 'flex-start', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}>
                               {msg.hora} {esMio && Iconos.CheckDoble}
                             </span>
                          </div>
                        );
                      })}
                      <div ref={chatEndRef} />
                   </div>
                   
                   <div style={{ padding: '20px', borderTop: '1px solid #cbd5e1', backgroundColor: '#fff', display: 'flex', gap: '10px' }}>
                      <input type="text" placeholder="Escribe tu sentencia segura aquí..." style={{ flex: 1, padding: '14px 20px', borderRadius: '25px', border: '1px solid #94a3b8', outline: 'none', fontSize: '15px', backgroundColor: '#f8fafc', color: '#0f172a' }} value={nuevoMensaje} onChange={e => setNuevoMensaje(e.target.value)} onKeyDown={e => e.key === 'Enter' && enviarMensajeChatReal()} />
                      <button style={{ backgroundColor: '#059669', color: '#fff', border: 'none', borderRadius: '50%', width: '50px', height: '50px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(5,150,105,0.3)', transition: 'transform 0.1s', ':active': { transform: 'scale(0.95)' } }} onClick={enviarMensajeChatReal}>
                         {Iconos.Play}
                      </button>
                   </div>
                </div>
             )}

             {/* VIDEOLLAMADA REAL (WEBRTC) */}
             {tabAsesoria === 'videollamada' && (
                <div style={{ flex: 1, backgroundColor: '#0f172a', borderRadius: '16px', minHeight: '600px', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
                   
                   {/* PANTALLA PRINCIPAL: CÁMARA REMOTA */}
                   <div style={{ flex: 1, width: '100%', height: '100%', backgroundColor: '#000', position: 'relative' }}>
                      <video ref={videoRemotoRef} autoPlay playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      {!hayVideoRemoto && (
                        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', color: '#fff' }}>
                          <div style={{ width: '100px', height: '100px', borderRadius: '50%', backgroundColor: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', margin: '0 auto 20px auto', border: '2px solid #334155', animation: 'pulse 2s infinite' }}>{Iconos.Video}</div>
                          <h2 style={{ margin: '0 0 10px 0', fontWeight: '800' }}>Abriendo Petición a PeerConnection...</h2>
                          <p style={{ color: '#94a3b8', fontWeight: '500' }}>Ambos nodos de la red deben estar en esta misma instancia de sala para enlazarse.</p>
                        </div>
                      )}
                      
                      {/* Control superior info */}
                      <div style={{ position: 'absolute', top: '20px', left: '20px', backgroundColor: 'rgba(15, 23, 42, 0.7)', padding: '10px 15px', borderRadius: '8px', color: '#fff', fontSize: '12px', fontWeight: 'bold', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                        Red P2P Activa: Latencia ~45ms | ICE: Connected
                      </div>
                   </div>
                   
                   {/* PANTALLA PEQUEÑA (PiP): NUESTRA CÁMARA LOCAL */}
                   <div style={{ position: 'absolute', bottom: '100px', right: '30px', width: '220px', height: '150px', backgroundColor: '#1e293b', borderRadius: '12px', border: '3px solid #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', boxShadow: '0 10px 15px rgba(0,0,0,0.5)', overflow: 'hidden' }}>
                      <video ref={videoWebcamLocalRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)', filter: !camaraActivada ? 'blur(10px) brightness(0.2)' : 'none' }} />
                      {!camaraActivada && <div style={{ position: 'absolute', color: '#fff' }}>Cámara Desactivada</div>}
                   </div>
                   
                   {/* CONTROLES INFERIORES */}
                   <div style={{ position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '20px', backgroundColor: 'rgba(15,23,42,0.85)', padding: '15px 30px', borderRadius: '30px', backdropFilter: 'blur(10px)', border: '1px solid #334155', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}>
                      <button style={{ width: '50px', height: '50px', borderRadius: '50%', border: 'none', backgroundColor: microfonoActivado ? '#475569' : '#ef4444', color: '#fff', cursor: 'pointer', fontSize: '20px', transition: 'all 0.2s', display: 'flex', justifyContent: 'center', alignItems: 'center' }} onClick={toggleMicrofono} title={microfonoActivado ? "Desactivar Micrófono" : "Activar Micrófono"}>
                         {microfonoActivado ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg> : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>}
                      </button>
                      <button style={{ width: '50px', height: '50px', borderRadius: '50%', border: 'none', backgroundColor: camaraActivada ? '#475569' : '#ef4444', color: '#fff', cursor: 'pointer', fontSize: '20px', transition: 'all 0.2s', display: 'flex', justifyContent: 'center', alignItems: 'center' }} onClick={toggleCamara} title={camaraActivada ? "Desactivar Cámara" : "Activar Cámara"}>
                         {camaraActivada ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg> : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2m5.66 0H14a2 2 0 0 1 2 2v3.34l1 1L23 7v10"/><line x1="1" y1="1" x2="23" y2="23"/></svg>}
                      </button>
                      <button style={{ width: '50px', height: '50px', borderRadius: '50%', border: 'none', backgroundColor: '#ef4444', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(239, 68, 68, 0.4)', transition: 'transform 0.2s', ':hover': { transform: 'scale(1.1)' } }} onClick={() => setTabAsesoria('calendario')} title="Terminar conexión segura">
                         {Iconos.Cerrar}
                      </button>
                   </div>
                </div>
             )}
          </div>
        )}

        {/* VISTA DE SUSCRIPCIONES DENTRO DEL PANEL (MI PLAN) */}
        {tabActiva === 'suscripciones' && usuarioReal?.rol !== 'admin' && (
          <div>
            <h2 style={{ fontSize: '28px', color: '#0f172a', marginBottom: '10px', fontWeight: '900' }}>Tu Suscripción Activa en Plataforma: <span style={{color: '#059669', textTransform: 'uppercase'}}>{usuarioReal.suscripcion || 'Gratuito'}</span></h2>
            <p style={{ color: '#475569', marginBottom: '40px', fontWeight: '500' }}>Aquí puedes aplicar un Upgrade a tu instancia para obtener funciones de nivel Premium como exportación en CSV, análisis algorítmico de auditorías y prioridad alta en los sockets de atención.</p>
            <ComponentePlanes modoInterno={true} setVista={setVista} usuarioReal={usuarioReal} iniciarPagoModal={iniciarPagoModal} />
          </div>
        )}

        {/* BASE DE CONOCIMIENTO */}
        {tabActiva === 'centro_ayuda' && usuarioReal?.rol !== 'admin' && (
          <div>
            <h2 style={{ margin: '0 0 30px 0', color: '#0f172a', fontSize: '24px', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '900' }}>
              {Iconos.Ayuda} Base de Conocimiento Institucional
            </h2>
            <h3 style={{ color: '#334155', fontSize: '18px', marginBottom: '15px', fontWeight: '800' }}>Documentación Técnica Extendida</h3>
            <div style={css.cardGrid}>
              {articulosAyuda.map(art => (
                <div key={art.id} style={css.mediaCard} onClick={() => setArticuloActivo(art)}>
                  <div style={{ height: '140px', backgroundImage: `url(${art.img})`, backgroundSize: 'cover', backgroundPosition: 'center', borderBottom: '1px solid #e2e8f0' }} />
                  <div style={{ padding: '20px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '800', color: '#059669', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{art.tag}</span>
                    <h4 style={{ margin: '10px 0', color: '#0f172a', fontSize: '18px', fontWeight: '800', lineHeight: '1.4' }}>{art.titulo}</h4>
                    <p style={{ margin: 0, fontSize: '14px', color: '#475569', lineHeight: '1.6', fontWeight: '500' }}>{art.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PANEL DE ALERTAS FUNCIONAL */}
        {tabActiva === 'recordatorios' && usuarioReal?.rol !== 'admin' && (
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
        )}

        {/* ==============================================
            VISTAS PARA EL EQUIPO ADMINISTRADOR ECOLEDGER (NIVEL 5)
        ================================================*/}
        
        {tabActiva === 'admin_dashboard' && usuarioReal?.rol === 'admin' && (
          <div style={{ maxWidth: '1000px' }}>
            <h2 style={{ color: '#0f172a', fontSize: '28px', marginBottom: '10px', fontWeight: '900' }}>Estadísticas Globales de la Plataforma (Root)</h2>
            <p style={{ color: '#475569', marginBottom: '30px', fontWeight: '500' }}>Métricas operativas y control de infraestructura general de los clústeres de emprendedores.</p>
            <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
              <div style={css.tarjeta}><span style={{ color: '#475569', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase' }}>Microempresas Registradas</span><h2 style={{ margin: '10px 0 0 0', fontSize: '36px', color: '#2563eb', fontWeight: '900' }}>142</h2><span style={{color: '#10b981', fontSize: '13px', fontWeight: 'bold'}}>+12% este mes</span></div>
              <div style={{...css.tarjeta, borderTop: '4px solid #059669'}}><span style={{ color: '#475569', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase' }}>Sesiones WebRTC (Semana)</span><h2 style={{ margin: '10px 0 0 0', fontSize: '36px', fontWeight: '900' }}>24</h2><span style={{color: '#64748b', fontSize: '13px', fontWeight: 'bold'}}>Ancho de banda: Estable</span></div>
              <div style={{...css.tarjeta, borderTop: '4px solid #f59e0b'}}><span style={{ color: '#475569', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase' }}>Caché de Suscripciones</span><h2 style={{ margin: '10px 0 0 0', fontSize: '36px', fontWeight: '900' }}>$85,400</h2><span style={{color: '#10b981', fontSize: '13px', fontWeight: 'bold'}}>ARR Proyectado: $1.02M</span></div>
            </div>

            {/* Gráfica agregada admin */}
            <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '16px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
               <h3 style={{ margin: '0 0 20px 0', color: '#0f172a', fontWeight: '800' }}>Alta de usuarios (Q1-Q2)</h3>
               <div style={{ display: 'flex', alignItems: 'flex-end', height: '150px', gap: '10px', paddingBottom: '10px', borderBottom: '2px solid #e2e8f0' }}>
                 {[30, 45, 60, 50, 90, 142].map((val, i) => (
                   <div key={i} style={{ flex: 1, backgroundColor: '#2563eb', height: `${(val/150)*100}%`, borderRadius: '4px 4px 0 0', position: 'relative', display: 'flex', justifyContent: 'center' }}>
                     <span style={{ position: 'absolute', top: '-20px', fontSize: '11px', fontWeight: 'bold', color: '#475569' }}>{val}</span>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        )}

        {tabActiva === 'admin_usuarios' && usuarioReal?.rol === 'admin' && (
          <div style={{ maxWidth: '1000px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h2 style={{ color: '#0f172a', fontSize: '28px', marginBottom: '10px', fontWeight: '900' }}>Directorio de Nodos Emprendedores</h2>
                <p style={{ color: '#475569', margin: 0, fontWeight: '500' }}>Panel de administración profunda de clientes activos y privilegios de planes.</p>
              </div>
              <input type="text" placeholder="Buscar por RFC o Nombre..." style={{...css.inputAuth, width: '300px', marginBottom: 0}} />
            </div>
            <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflowX: 'auto' }}>
               <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '800px' }}>
                 <thead>
                   <tr>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ID NODO</th>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ENTIDAD</th>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>PLAN ACTIVO</th>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>SALUD FISCAL</th>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ACCIONES</th>
                   </tr>
                 </thead>
                 <tbody>
                   <tr style={{':hover': {backgroundColor: '#f8fafc'}}}>
                     <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '13px', fontWeight: 'bold'}}>#9001</td>
                     <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontWeight: '800', color: '#0f172a'}}>Juan Pérez (EcoStore)<br/><span style={{fontSize: '11px', color: '#94a3b8', fontWeight: 'normal'}}>juan@ecostore.com</span></td>
                     <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}><span style={css.badge}>Gratuito</span></td>
                     <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}><span style={{color: '#059669', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px'}}><div style={{width:'8px',height:'8px',borderRadius:'50%',backgroundColor:'#059669'}}></div>Óptima</span></td>
                     <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}><button style={{...css.btnSecundario, padding: '8px 12px', fontSize: '12px'}}>Forzar Upgrade</button></td>
                   </tr>
                   <tr style={{':hover': {backgroundColor: '#f8fafc'}}}>
                     <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '13px', fontWeight: 'bold'}}>#9002</td>
                     <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontWeight: '800', color: '#0f172a'}}>Ana Martínez (Café Verde)<br/><span style={{fontSize: '11px', color: '#94a3b8', fontWeight: 'normal'}}>ana@cafeverde.com</span></td>
                     <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}><span style={{...css.badge, backgroundColor: '#fef3c7', color: '#92400e', border: '1px solid #d97706'}}>Premium</span></td>
                     <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}><span style={{color: '#ef4444', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px'}}><div style={{width:'8px',height:'8px',borderRadius:'50%',backgroundColor:'#ef4444'}}></div>Auditoría Req.</span></td>
                     <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}><button style={{...css.btnSecundario, padding: '8px 12px', fontSize: '12px'}}>Editar Objeto</button></td>
                   </tr>
                 </tbody>
               </table>
            </div>
          </div>
        )}

        {tabActiva === 'admin_asesorias' && usuarioReal?.rol === 'admin' && (
          <div style={{ maxWidth: '1000px' }}>
            <h2 style={{ color: '#0f172a', fontSize: '28px', margin: '0 0 10px 0', fontWeight: '900' }}>Auditoría: Peticiones de Asesoría WebRTC</h2>
            <p style={{ color: '#475569', marginBottom: '30px', fontWeight: '500' }}>Administra el pipeline de la cola. Aprueba, asigna o pospone las sesiones de videollamada de los contribuyentes.</p>
            <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflowX: 'auto' }}>
               <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '800px' }}>
                 <thead>
                   <tr>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>CLIENTE NODO</th>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>TIMESTAMPS</th>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>TEMA Y LOG</th>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ESTADO ACTUAL</th>
                     <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ACCIÓN LÓGICA</th>
                   </tr>
                 </thead>
                 <tbody>
                   {asesorias.length === 0 ? (
                     <tr><td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: '#64748b', fontWeight: '600' }}>El stack de peticiones está completamente limpio.</td></tr>
                   ) : (
                     asesorias.map(cita => (
                       <tr key={cita.id_asesoria} style={{':hover': {backgroundColor: '#f8fafc'}, transition: 'background-color 0.2s'}}>
                         <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontWeight: '900', color: '#0f172a'}}>{cita.cliente_nombre || 'Usuario Cliente'}</td>
                         <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: '#475569', fontWeight: '600'}}>{String(cita.fecha_hora).replace('T', ' ')} hrs</td>
                         <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: '#475569', fontWeight: '500', fontSize: '14px', maxWidth: '250px'}}>{cita.notas || 'Sin payload descriptivo'}</td>
                         <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}>
                            <span style={{ 
                                display: 'inline-block',
                                backgroundColor: cita.estado === 'ACEPTADA' ? '#d1fae5' : cita.estado === 'RECHAZADA' ? '#fee2e2' : cita.estado === 'POSPUESTA' ? '#fef3c7' : '#f1f5f9', 
                                color: cita.estado === 'ACEPTADA' ? '#065f46' : cita.estado === 'RECHAZADA' ? '#991b1b' : cita.estado === 'POSPUESTA' ? '#92400e' : '#475569', 
                                padding: '4px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: 'bold', 
                                border: `1px solid ${cita.estado === 'ACEPTADA' ? '#059669' : cita.estado === 'RECHAZADA' ? '#ef4444' : cita.estado === 'POSPUESTA' ? '#f59e0b' : '#94a3b8'}`
                              }}>
                                {cita.estado || 'PENDIENTE'}
                            </span>
                         </td>
                         <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}>
                            <div style={{ display: 'flex', gap: '5px' }}>
                               <button onClick={() => actualizarEstadoTicket(cita.id_asesoria, 'ACEPTADA')} style={{backgroundColor: '#059669', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s', ':hover': {filter: 'brightness(1.1)'}}}>Aprobar</button>
                               <button onClick={() => actualizarEstadoTicket(cita.id_asesoria, 'RECHAZADA')} style={{backgroundColor: '#ef4444', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer'}}>Denegar</button>
                               <button onClick={() => actualizarEstadoTicket(cita.id_asesoria, 'POSPUESTA')} style={{backgroundColor: '#f59e0b', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer'}}>Delay</button>
                            </div>
                         </td>
                       </tr>
                     ))
                   )}
                 </tbody>
               </table>
            </div>
          </div>
        )}

        {tabActiva === 'admin_contenido' && usuarioReal?.rol === 'admin' && (
          <div style={{ maxWidth: '1000px' }}>
            <h2 style={{ color: '#0f172a', fontSize: '28px', marginBottom: '10px', fontWeight: '900' }}>Administrador de Base de Conocimiento</h2>
            <p style={{ color: '#475569', marginBottom: '30px', fontWeight: '500' }}>Inyecta o purga los artículos y tutoriales que renderizan en el portal de las microempresas.</p>
            <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
               <button style={{ ...css.btnPrincipal, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                 {Iconos.Plus} Insertar Nuevo Log Documental
               </button>
               <div style={{ overflowX: 'auto' }}>
                 <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '600px' }}>
                   <thead>
                     <tr>
                       <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>TÍTULO DEL DOCUMENTO</th>
                       <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>TIPO NODO</th>
                       <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800'}}>ACCIONES</th>
                     </tr>
                   </thead>
                   <tbody>
                     {articulosAyuda.map(art => (
                        <tr key={art.id} style={{':hover':{backgroundColor: '#f8fafc'}}}>
                          <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontWeight: '800', color: '#0f172a'}}>{art.titulo}</td>
                          <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}><span style={css.badge}>Artículo Párrafo</span></td>
                          <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', display: 'flex', gap: '10px'}}>
                            <button style={{ background: 'none', border: 'none', color: '#2563eb', cursor: 'pointer', fontWeight: 'bold' }}>Editar</button>
                            <button style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold' }}>Purgar</button>
                          </td>
                        </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>
          </div>
        )}

        {tabActiva === 'admin_pagos' && usuarioReal?.rol === 'admin' && (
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
        )}

      </div>

      {/* ==========================================
          MODALES TÉCNICOS FLOTANTES (INTERFAZ DE USUARIO SUPERPUESTA)
      ========================================== */}

      {/* MODAL PARA INSERTAR ASIENTO (NUEVO REGISTRO EN LIBRO MAYOR) */}
      {mostrarFormulario && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(8px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 999 }}>
          <div style={{ backgroundColor: '#fff', padding: '32px', borderRadius: '24px', width: '450px', display: 'flex', flexDirection: 'column', gap: '16px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', border: '1px solid #cbd5e1', position: 'relative', animation: 'fadeIn 0.2s ease-out' }}>
            
            <button onClick={() => setMostrarFormulario(false)} style={{ position: 'absolute', top: '20px', right: '20px', background: '#f1f5f9', border: 'none', color: '#475569', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '32px', height: '32px', borderRadius: '50%', transition: 'all 0.2s', ':hover': { backgroundColor: '#e2e8f0' } }}>
              {Iconos.Cerrar}
            </button>

            <h3 style={{ margin: '0 0 5px 0', fontSize: '26px', color: '#0f172a', fontWeight: '900' }}>Inyectar Transacción</h3>
            <p style={{ margin: '0 0 15px 0', color: '#64748b', fontSize: '14px', lineHeight: '1.5', fontWeight: '500' }}>
              Los asientos se reflejarán instantáneamente en tu balance líquido y cálculos de IVA e ISR simulados.
            </p>
            
            <div>
              <label style={css.labelAuth}>Dirección del Flujo de Capital</label>
              <select style={{...css.inputAuth, marginBottom: 0, fontWeight: 'bold', color: nuevoMovimiento.tipo === 'Ingreso' ? '#059669' : '#ef4444'}} value={nuevoMovimiento.tipo} onChange={e => setNuevoMovimiento({ ...nuevoMovimiento, tipo: e.target.value })}>
                <option value="Ingreso">Entrada Positiva (Ingreso Bruto)</option>
                <option value="Gasto">Salida Operativa (Gasto Deducible/No Deducible)</option>
              </select>
            </div>
            
            <div>
              <label style={css.labelAuth}>Volumen Numérico Equivalente ($ MXN)</label>
              <input type="number" placeholder="0.00" style={{...css.inputAuth, marginBottom: 0, fontSize: '20px', fontWeight: '900', color: '#0f172a'}} value={nuevoMovimiento.monto} onChange={e => setNuevoMovimiento({ ...nuevoMovimiento, monto: e.target.value })} />
            </div>

            <div>
              <label style={css.labelAuth}>Payload de Descripción Comercial</label>
              <input type="text" placeholder="Ej. Adquisición de materiales ecológicos..." style={{...css.inputAuth, marginBottom: 0}} value={nuevoMovimiento.descripcion} onChange={e => setNuevoMovimiento({ ...nuevoMovimiento, descripcion: e.target.value })} />
            </div>
            
            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ flex: 1 }}>
                <label style={css.labelAuth}>Categorización Root</label>
                <select style={{...css.inputAuth, marginBottom: 0}} value={nuevoMovimiento.categoria} onChange={e => setNuevoMovimiento({ ...nuevoMovimiento, categoria: e.target.value })}>
                  <option value="Ventas">Ventas (Ingresos)</option>
                  <option value="Materiales">Materiales y Suministros</option>
                  <option value="Servicios">Servicios Básicos (Luz, Net)</option>
                  <option value="Otros">Otros (Requiere Auditoría)</option>
                </select>
              </div>
              <div style={{ flex: 1 }}>
                <label style={css.labelAuth}>Método Transaccional</label>
                <select style={{...css.inputAuth, marginBottom: 0}} value={nuevoMovimiento.metodo_de_pago} onChange={e => setNuevoMovimiento({ ...nuevoMovimiento, metodo_de_pago: e.target.value })}>
                  <option value="Transferencia">Red Bancaria (SPEI)</option>
                  <option value="Tarjeta">Terminal POS (TDD/TDC)</option>
                  <option value="Efectivo">Bóveda Física (Efectivo)</option>
                </select>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
              <button style={{...css.btnSecundario, flex: 1}} onClick={() => setMostrarFormulario(false)}>Cancelar Operación</button>
              <button style={{...css.btnPrincipal, flex: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px'}} onClick={guardarRegistroBD}>{Iconos.Plus} Inyectar a la Base de Datos</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE PASARELA DE PAGO FLOTANTE (UPGRADE DENTRO DEL DASHBOARD) */}
      {mostrarPasarela && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.95)', backdropFilter: 'blur(10px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
             <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '24px', width: '450px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', position: 'relative' }}>
               
               <button onClick={() => setMostrarPasarela(false)} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', transition: 'color 0.2s', ':hover': {color: '#ef4444'} }}>{Iconos.Cerrar}</button>
               
               <h2 style={{ fontSize: '24px', color: '#0f172a', margin: '0 0 5px 0', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '10px' }}>{Iconos.Tarjeta} Pasarela de Pago API</h2>
               <p style={{ color: '#475569', marginBottom: '25px', fontWeight: '500' }}>Autorización requerida para el <strong>Módulo Premium ($199 MXN)</strong>.</p>
               
               {estadoPago === 'espera' ? (
                 <>
                   <label style={css.labelAuth}>PAN (Número de Tarjeta)</label>
                   <input type="text" placeholder="0000 0000 0000 0000" maxLength="19" style={{...css.inputAuth, letterSpacing: '2px', fontFamily: 'monospace', fontSize: '18px', fontWeight: 'bold'}} value={datosPago.numero} onChange={e => setDatosPago({...datosPago, numero: e.target.value})} />
                   
                   <label style={css.labelAuth}>Nombre del Titular Receptáculo</label>
                   <input type="text" placeholder="Validación de identidad" style={css.inputAuth} value={datosPago.nombre} onChange={e => setDatosPago({...datosPago, nombre: e.target.value})} />
                   
                   <div style={{ display: 'flex', gap: '15px' }}>
                     <div style={{ flex: 1 }}>
                       <label style={css.labelAuth}>Vencimiento</label>
                       <input type="text" placeholder="MM/AA" maxLength="5" style={{...css.inputAuth, textAlign: 'center'}} value={datosPago.vencimiento} onChange={e => setDatosPago({...datosPago, vencimiento: e.target.value})} />
                     </div>
                     <div style={{ flex: 1 }}>
                       <label style={css.labelAuth}>Hash CVV</label>
                       <input type="password" placeholder="123" maxLength="4" style={{...css.inputAuth, textAlign: 'center', letterSpacing: '3px'}} value={datosPago.cvv} onChange={e => setDatosPago({...datosPago, cvv: e.target.value})} />
                     </div>
                   </div>
                   
                   <button style={{...css.btnPrincipal, width: '100%', marginTop: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px'}} onClick={procesarPagoSimulado}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                      Autorizar y Encriptar Pago
                   </button>
                   <p style={{textAlign: 'center', fontSize: '12px', color: '#94a3b8', marginTop: '15px'}}>Interconexión protegida con túnel TLS 1.3 directo al Gateway.</p>
                 </>
               ) : estadoPago === 'cargando' ? (
                 <div style={{ textAlign: 'center', padding: '40px 0' }}>
                   <div style={{ width: '50px', height: '50px', border: '5px solid #cbd5e1', borderTop: '5px solid #2563eb', borderRadius: '50%', margin: '0 auto 20px auto', animation: 'spin 0.8s linear infinite' }}></div>
                   <h3 style={{ color: '#0f172a', fontWeight: '900' }}>Negociando Handshake Bancario...</h3>
                   <p style={{ color: '#64748b', fontWeight: '500' }}>Validando fondos. No corrompas la sesión cerrando esta pestaña.</p>
                 </div>
               ) : (
                 <div style={{ textAlign: 'center', padding: '40px 0' }}>
                   <div style={{ color: '#059669', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'center' }}>
                     <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="16 12 12 8 8 12"/><line x1="12" y1="16" x2="12" y2="8"/></svg>
                   </div>
                   <h3 style={{ color: '#059669', fontSize: '28px', fontWeight: '900' }}>¡Token de Pago Verificado!</h3>
                   <p style={{ color: '#475569', fontWeight: '500', lineHeight: '1.6' }}>Bienvenido al ecosistema escalado Premium de EcoLedger. Tus módulos avanzados se están inicializando en el Dashboard en este momento.</p>
                 </div>
               )}
             </div>
          </div>
      )}

      {/* LECTOR DE ARTÍCULOS (BASE DE CONOCIMIENTO EXPANDIDA) */}
      {articuloActivo && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.95)', backdropFilter: 'blur(8px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: '#fff', borderRadius: '24px', width: '90%', maxWidth: '800px', maxHeight: '90vh', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', position: 'relative', animation: 'slideUp 0.3s ease-out' }}>
            
            <button onClick={() => setArticuloActivo(null)} style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(15,23,42,0.8)', color: '#fff', border: 'none', width: '40px', height: '40px', borderRadius: '50%', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', transition: 'all 0.2s', zIndex: 10, backdropFilter: 'blur(4px)', boxShadow: '0 4px 6px rgba(0,0,0,0.3)', ':hover': {transform: 'scale(1.1)'} }}>
              {Iconos.Cerrar}
            </button>

            <div style={{ height: '300px', backgroundImage: `url(${articuloActivo.img})`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
               <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '150px', background: 'linear-gradient(to top, rgba(255,255,255,1), rgba(255,255,255,0))' }}></div>
            </div>

            <div style={{ padding: '0 40px 40px 40px', overflowY: 'auto', flex: 1 }}>
              <span style={{ fontSize: '13px', fontWeight: '900', color: '#059669', textTransform: 'uppercase', letterSpacing: '1px', backgroundColor: '#d1fae5', padding: '4px 10px', borderRadius: '8px' }}>{articuloActivo.tag}</span>
              <h2 style={{ margin: '15px 0 25px 0', fontSize: '36px', color: '#0f172a', fontWeight: '900', lineHeight: '1.2' }}>{articuloActivo.titulo}</h2>
              
              <div style={{ color: '#334155', lineHeight: '1.9', fontSize: '17px', fontWeight: '500' }}>
                {articuloActivo.contenidoCompleto ? articuloActivo.contenidoCompleto : <p>{articuloActivo.desc}</p>}
              </div>
              
              <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '2px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#0f172a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>E</div>
                    <div>
                      <span style={{ display: 'block', fontWeight: '800', color: '#0f172a', fontSize: '14px' }}>Equipo Editorial EcoLedger</span>
                      <span style={{ display: 'block', color: '#64748b', fontSize: '12px', fontWeight: 'bold' }}>Revisado: {hoyStr}</span>
                    </div>
                 </div>
                 <button style={css.btnSecundario} onClick={() => setArticuloActivo(null)}>Finalizar Lectura</button>
              </div>
            </div>

          </div>
        </div>
      )}
      
      {/* Estilos CSS Inline extra para animaciones complejas */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(255,255,255, 0.4); } 70% { box-shadow: 0 0 0 20px rgba(255,255,255, 0); } 100% { box-shadow: 0 0 0 0 rgba(255,255,255, 0); } }
      `}} />

    </div>
  );
}

export default App;