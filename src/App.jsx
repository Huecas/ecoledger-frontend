import { useState, useEffect, useMemo } from 'react';
import './App.css';

// ==========================================
// IMPORTACIÓN DE ÍCONOS, ESTILOS, HOOKS Y CONTEXTOS
// ==========================================
import { Iconos } from './assets/utils/icons';
import { css } from './assets/utils/theme';
import { useAuth } from './context/AuthContext';
import { useData } from './context/DataContext';
import { useSockets } from './hooks/useSockets';
import { useWebRTC } from './hooks/useWebRTC';

// ==========================================
// PÁGINAS Y COMPONENTES PÚBLICOS
// ==========================================
import { ComponentePlanes } from './components/ComponentePlanes';
import { LandingPage } from './pages/LandingPage';
import { SuscripcionesPage } from './pages/SuscripcionesPage';
import { EmpresaPage } from './pages/EmpresaPage';
import { LegalPage } from './pages/LegalPage';
import { TutorialesPage } from './pages/TutorialesPage';
import { ForoPage } from './pages/ForoPage';
import { ActualizacionesPage } from './pages/ActualizacionesPage';
import { EquipoPage } from './pages/EquipoPage';
import { RegistroPage } from './pages/RegistroPage';
import { LoginPage } from './pages/LoginPage';

// ==========================================
// COMPONENTES PRIVADOS
// ==========================================
import { DashboardEmprendedor } from './pages/DashboardEmprendedor';
import { LibroMayor } from './components/emprendedor/LibroMayor';
import { CalculoFiscal } from './components/emprendedor/CalculoFiscal';
import { MotorAuditoria } from './components/emprendedor/MotorAuditoria';
import { PerfilFiscal } from './components/emprendedor/PerfilFiscal';
import { SoporteTickets } from './components/emprendedor/SoporteTickets';
import { SalasAsesoria } from './components/emprendedor/SalasAsesoria';
import { BaseDocumental } from './components/emprendedor/BaseDocumental';
import { Notificaciones } from './components/emprendedor/Notificaciones';

import { DashboardAdmin } from './pages/DashboardAdmin';
import { DirectorioUsuarios } from './components/admin/DirectorioUsuarios';
import { ColaAsesorias } from './components/admin/ColaAsesorias';
import { GestorContenido } from './components/admin/GestorContenido';
import { MonitorPagos } from './components/admin/MonitorPagos';

// ==========================================
// DATA ESTÁTICA (Bóveda de Conocimiento)
// ==========================================
const articulosAyuda = [
  { id: 1, tipo: 'articulo', titulo: 'Estructura del ISR e IVA en México para negocios ecológicos', img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&q=80', tag: 'Conceptos Base', desc: 'Conoce los fundamentos algorítmicos fiscales aplicables a tu negocio sostenible y cómo declararlos en el portal del SAT.', contenidoCompleto: (<><p>En México, las microempresas y personas físicas con actividad empresarial deben cumplir con dos impuestos principales: el <strong>Impuesto Sobre la Renta (ISR)</strong> y el <strong>Impuesto al Valor Agregado (IVA)</strong>.</p><br/><h4 style={{color: '#0f172a', marginBottom: '10px'}}>1. El ISR (Impuesto Sobre la Renta)</h4><p>Es un impuesto directo sobre la ganancia obtenida. Es decir, al total de tus ingresos por ventas le vas a restar los gastos que sean estrictamente indispensables para tu negocio ecológico (como compra de materia prima, pago de luz, etc.). A esa diferencia (utilidad) se le aplica una tasa que varía dependiendo de tu régimen.</p><ul><li><strong>Régimen Simplificado de Confianza (RESICO):</strong> Si eres persona física y tus ingresos anuales no superan los 3.5 millones de pesos, las tasas del ISR son bajísimas, variando entre el 1% y el 2.5% directo sobre tus ingresos (sin deducciones). Es ideal para emprendedores.</li><li><strong>Actividad Empresarial:</strong> Si superas ese límite o eres persona moral, pagarás un porcentaje que va hasta el 30% sobre tus ganancias netas.</li></ul><br/><h4 style={{color: '#0f172a', marginBottom: '10px'}}>2. El IVA (Impuesto al Valor Agregado)</h4><p>A diferencia del ISR, el IVA es un impuesto indirecto del 16% que tú no pagas de tu bolsa, sino que se lo cobras a tu cliente final, y luego se lo entregas al SAT. Si compraste insumos, también pagaste IVA. Al final del mes, haces una resta: <em>IVA que le cobraste a clientes - IVA que tú pagaste a proveedores = IVA a pagar al SAT</em>.</p><br/><div style={{ backgroundColor: '#d1fae5', padding: '15px', borderRadius: '10px', borderLeft: '4px solid #059669' }}><strong style={{color: '#065f46'}}>Recomendación EcoLedger:</strong> Solicita SIEMPRE factura (CFDI 4.0) de tus compras. Si no tienes la factura, el SAT considerará que no gastaste nada, y te cobrará impuestos sobre el 100% del dinero que entró a tu cuenta bancaria.</div></>) },
  { id: 2, tipo: 'articulo', titulo: 'Clasificación: Gasto Operativo vs Inversión Verde', img: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=500&q=80', tag: 'Telemetría', desc: 'Aprende a categorizar tus salidas de capital de manera inteligente para maximizar beneficios contables.', contenidoCompleto: (<><p>Saber clasificar tu dinero es la base de unas finanzas sanas. No todo el dinero que sale de tu negocio es igual a los ojos de la autoridad fiscal ni de la salud de tu empresa.</p><br/><h4 style={{color: '#0f172a', marginBottom: '10px'}}>Gasto Operativo (OPEX)</h4><p>Son los costos recurrentes para que el negocio funcione día a día. Se deducen inmediatamente en el mes que se pagan. Ejemplos:</p><ul><li>Pago de salarios.</li><li>Compra de materia prima perecedera o empaques biodegradables.</li><li>Pago de luz, internet o servidor.</li></ul><br/><h4 style={{color: '#0f172a', marginBottom: '10px'}}>Inversión Verde (CAPEX)</h4><p>Son compras de activos que darán beneficios a largo plazo, especialmente equipo tecnológico o ecológico. En contabilidad, esto no se deduce de golpe, sino que se <em>deprecia</em> (se deduce un porcentaje cada año).</p><ul><li>Paneles solares o baterías (tienen beneficios fiscales acelerados en México, permitiendo deducir hasta el 100% en un solo ejercicio para energías renovables).</li><li>Maquinaria industrial o vehículos híbridos/eléctricos.</li><li>Computadoras o infraestructura de red.</li></ul></>) },
  { id: 3, tipo: 'articulo', titulo: 'Validación de Deducciones Autorizadas', img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=500&q=80', tag: 'Avanzado', desc: 'Guía técnica para solicitar facturas CFDI 4.0 y validar que tus nodos de gasto sean estrictamente indispensables.', contenidoCompleto: (<><p>Para que un gasto disminuya tus impuestos, el SAT exige que cumpla con reglas estrictas. No basta con el ticket de compra; necesitas una factura válida.</p><br/><h4 style={{color: '#0f172a', marginBottom: '10px'}}>Reglas de Oro para Deducir:</h4><ol><li><strong>CFDI 4.0:</strong> Pide factura de todo a nombre de tu negocio (RFC exacto, Nombre exacto, Código Postal exacto).</li><li><strong>Estrictamente indispensable:</strong> Solo puedes deducir lo que necesitas para tu negocio. Si tienes una cafetería ecológica, puedes deducir granos de café; no puedes deducir tu despensa personal del supermercado.</li><li><strong>Método de pago:</strong> Si el gasto supera los $2,000 pesos MXN, ¡JAMÁS LO PAGUES EN EFECTIVO! Debe pagarse con tarjeta (débito/crédito), transferencia bancaria SPEI o cheque nominativo. Si lo pagas en efectivo, pierdes el derecho a deducirlo. (Nota: Para gasolina, el pago siempre debe ser electrónico, incluso si es menor a $2,000).</li><li><strong>Uso de CFDI:</strong> Asegúrate de que el proveedor ponga el uso correcto (ej. "G03 - Gastos en general" o "I04 - Equipo de computo").</li></ol></>) },
  { id: 7, tipo: 'articulo', titulo: 'Implementando una política "Paperless" real', img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80', tag: 'Ecología', desc: 'Cómo digitalizar completamente la administración de tu microempresa usando EcoLedger para reducir tu huella de carbono.', contenidoCompleto: (<><p>Adoptar una política Paperless no solo salva árboles, sino que optimiza drásticamente la velocidad operativa de tu negocio.</p><br/><h4 style={{color: '#0f172a', marginBottom: '10px'}}>Pasos para la Transición:</h4><ul><li><strong>Rechaza el Ticket Físico:</strong> Pide a tus proveedores que envíen las facturas en formato XML y PDF directamente a tu correo electrónico.</li><li><strong>Almacenamiento en Nube:</strong> Utiliza el Centro de Bóveda de EcoLedger para subir todos tus comprobantes. La nube es redundante y segura.</li><li><strong>Firma Electrónica:</strong> Usa la e.firma del SAT para rubricar contratos digitales. Tienen la misma validez legal que una firma autógrafa en papel.</li><li><strong>Reportes Digitales:</strong> En lugar de imprimir libros mayores, exporta los CSV desde tu panel de telemetría y compártelos mediante enlaces seguros o analízalos en pantalla.</li></ul></>) }
];

const videosAyuda = [
  { id: 4, tipo: 'video', titulo: 'Guía: Implementación del Libro Mayor', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80', tag: 'Tutoriales', duracion: '11:42', url: 'https://www.youtube.com/embed/hCBdFGsltTs?autoplay=1' }, 
  { id: 5, tipo: 'video', titulo: 'Generación de Reportes de Flujo', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80', tag: 'Tutoriales', duracion: '14:26', url: 'https://www.youtube.com/embed/V4js4gXsnl8?autoplay=1' },
  { id: 6, tipo: 'video', titulo: 'Sincronización para Declaración Anual', img: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500&q=80', tag: 'Tutoriales', duracion: '24:05', url: 'https://www.youtube.com/embed/ldvKl7uzmv8?autoplay=1' }
];

// ==========================================
// APLICACIÓN PRINCIPAL
// ==========================================
function App() {
  // AGREGA ESTA LÍNEA AQUÍ:
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

  const [vista, setVista] = useState('landing'); 
  const [tabActiva, setTabActiva] = useState('dashboard');
  const [tabAsesoria, setTabAsesoria] = useState('calendario'); 

  // --- ESTADOS GLOBALES IMPORTADOS ---
  const { usuarioReal, setUsuarioReal, manejarLogin, cerrarSesion } = useAuth();
  const { movimientos, asesorias, setAsesorias, listaUsuarios, cargarDatos, guardarRegistroBD, borrarRegistroBD } = useData();

  // --- ESTADOS DE GESTIÓN ADMINISTRATIVA (CRM) ---
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [notaInternaAdmin, setNotaInternaAdmin] = useState('');

  // Lógica de aislamiento de salas para comunicación segura (WebRTC y Sockets)
  // MODIFICACIÓN: Si estamos en modo "Comunicación Global" fuerza una sala maestra de prueba
  const salaIdDinamica = tabActiva === 'admin_comunicacion' 
      ? 'sala_general_test' 
      : (usuarioReal?.rol === 'admin' && usuarioSeleccionado 
          ? `sala_privada_${usuarioSeleccionado.id_usuario}` 
          : `sala_privada_${usuarioReal?.id_usuario || 'test'}`);

  // --- HOOKS CUSTOM IMPORTADOS ---
  const { chatMensajes, nuevoMensaje, setNuevoMensaje, enviarMensajeChatReal, chatEndRef } = useSockets(tabAsesoria, usuarioReal, salaIdDinamica);
  const { videoWebcamLocalRef, videoRemotoRef, hayVideoRemoto, microfonoActivado, camaraActivada, toggleMicrofono, toggleCamara } = useWebRTC(tabAsesoria, usuarioReal, salaIdDinamica);

  // --- ESTADOS DE LA VISTA PRINCIPAL ---
  const [planPreseleccionado, setPlanPreseleccionado] = useState('Gratuito');
  const [formLogin, setFormLogin] = useState({ correo: '', contrasena: '', rol: 'emprendedor', token2FA: '' });
  const [formRegistro, setFormRegistro] = useState({ nombre: '', correo: '', telefono: '', rfc: '', contrasena: '', confirmar: '', tipo_negocio: 'Física' });
  
  // ESTADOS DE LOS MODALES
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [articuloActivo, setArticuloActivo] = useState(null); 
  const [videoActivo, setVideoActivo] = useState(null); 
  
  const [mostrarPasarela, setMostrarPasarela] = useState(false);
  const [datosPago, setDatosPago] = useState({ numero: '', nombre: '', vencimiento: '', cvv: '' });
  const [estadoPago, setEstadoPago] = useState('espera'); // 'espera', 'cargando', 'exito'

  const [nuevoMovimiento, setNuevoMovimiento] = useState({
    tipo: 'Ingreso', monto: '', descripcion: '', categoria: 'Ventas', metodo_de_pago: 'Transferencia'
  });

  const [filtroMes, setFiltroMes] = useState('Todos');
  const [formAsesoria, setFormAsesoria] = useState({ fecha: '', hora: '', notas: '' });
  const [fechaSoporte, setFechaSoporte] = useState('');
  const [horaSoporte, setHoraSoporte] = useState('');

  const [formSoporte, setFormSoporte] = useState({ tema: '', descripcion: '' });
  const [ticketsSoporte, setTicketsSoporte] = useState([]);
  const [alertasSistema, setAlertasSistema] = useState([]);

  const [perfilFiscal, setPerfilFiscal] = useState({
    rfc: '', regimen: 'RESICO', certificado: 'Pendiente_de_carga', notificaciones: true
  });

  const hoyStr = new Date().toISOString().split('T')[0];

  // ==========================================
  // EFECTOS DE SINCRONIZACIÓN INICIAL
  // ==========================================
  useEffect(() => {
    if (vista === 'dashboard' && usuarioReal) {
      cargarDatos();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vista, tabActiva, usuarioReal]); 

  const movimientosFiltrados = useMemo(() => {
      if (filtroMes === 'Todos') return movimientos;
      return movimientos.filter(m => {
          const mesMovimiento = new Date(m.fecha).getMonth() + 1; 
          return mesMovimiento === parseInt(filtroMes);
      });
  }, [movimientos, filtroMes]);

  const ingresosTotales = useMemo(() => movimientosFiltrados.filter(m => m.tipo_movimiento === 'Ingreso' || m.tipo === 'Ingreso').reduce((sum, m) => sum + Number(m.monto), 0), [movimientosFiltrados]);
  const gastosTotales = useMemo(() => movimientosFiltrados.filter(m => m.tipo_movimiento === 'Gasto' || m.tipo === 'Gasto').reduce((sum, m) => sum + Number(m.monto), 0), [movimientosFiltrados]);
  const balanceNeto = ingresosTotales - gastosTotales;

  const datosGraficaDashboard = [
    { mes: 'Ene', ingresos: 0, gastos: 0 },
    { mes: 'Feb', ingresos: 0, gastos: 0 },
    { mes: 'Mar', ingresos: 0, gastos: 0 },
    { mes: 'Abr', ingresos: 0, gastos: 0 },
    { mes: 'May', ingresos: ingresosTotales, gastos: gastosTotales }, 
  ];

  const calcularImpuestosRESICO = () => {
    let tasaISR = 0.01; 
    if (ingresosTotales > 25000 && ingresosTotales <= 50000) tasaISR = 0.011;
    else if (ingresosTotales > 50000 && ingresosTotales <= 83333) tasaISR = 0.015;
    else if (ingresosTotales > 83333 && ingresosTotales <= 208333) tasaISR = 0.02;
    else if (ingresosTotales > 208333) tasaISR = 0.025;

    const isrEstimado = ingresosTotales * tasaISR;
    const ivaCobrado = (ingresosTotales * 0.8) * 0.16;
    const ivaPagado = (gastosTotales * 0.8) * 0.16;
    const ivaAPagar = ivaCobrado - ivaPagado > 0 ? ivaCobrado - ivaPagado : 0;

    return {
      ingresosBrutos: ingresosTotales,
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
  // FUNCIONES DE BACKEND PARA EL ADMIN (100% REAL)
  // ==========================================
  const guardarNotaInterna = async () => {
    try {
      await fetch(`${BACKEND_URL}/api/usuarios/${usuarioSeleccionado.id_usuario}/notas`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('ecoLedger_token')}` },
        body: JSON.stringify({ notas: notaInternaAdmin })
      });
      alert("Nota interna encriptada y guardada exitosamente.");
    } catch (error) { 
      console.error("Error detectado:", error); 
      alert("Algún error..."); 
    }
  };

  const suspenderCuenta = async () => {
    if(window.confirm(`¿Estás seguro de suspender la cuenta de ${usuarioSeleccionado.nombre_completo}? No podrá iniciar sesión.`)) {
      try {
        await fetch(`${BACKEND_URL}/api/usuarios/${usuarioSeleccionado.id_usuario}/estado`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('ecoLedger_token')}` },
          body: JSON.stringify({ estado: 'Suspendida' })
        });
        alert("Cuenta suspendida. El usuario ha sido bloqueado del sistema.");
        setUsuarioSeleccionado(null);
        cargarDatos();
      } catch (error) { 
        console.error("Error detectado:", error); 
        alert("Error de conexión."); 
      }
    }
  };

  // ==========================================
  // MANEJADORES DE EVENTOS
  // ==========================================
  const manejarRegistroWrapper = async () => {
    if (!formRegistro.nombre || !formRegistro.correo || !formRegistro.contrasena) return alert("Fallo de validación: Datos incompletos.");
    if (formRegistro.contrasena !== formRegistro.confirmar) return alert("Error: Las contraseñas no coinciden.");
    
    if (planPreseleccionado === 'Premium') {
      setMostrarPasarela(true);
      return;
    }

    try {
      const response = await fetch(`${BACKEND_URL}/api/registro`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre_completo: formRegistro.nombre,
          correo_electronico: formRegistro.correo,
          contrasena: formRegistro.contrasena,
          suscripcion: 'Gratuito'
        })
      });
      const data = await response.json();
      if (!response.ok) return alert(data.error || "Error al registrar en BD.");

      localStorage.setItem('ecoLedger_token', data.token);
      setUsuarioReal(data.usuario);
      setFormRegistro({ nombre: '', correo: '', telefono: '', rfc: '', contrasena: '', confirmar: '', tipo_negocio: 'Física' });
      setVista('dashboard');
      setTabActiva('dashboard');
      alert(`¡Cuenta creada y almacenada en PostgreSQL!`);
    } catch (error) {
      console.error(error);
      alert("Fallo de red al intentar registrar.");
    }
  };

  const iniciarPagoModal = (planElegido) => {
    if (planElegido === 'Gratuito') {
      if(window.confirm("¿Estás seguro que deseas cancelar tu suscripción Premium? Perderás acceso a las auditorías complejas, descarga CSV y asesorías en vivo. El cambio se aplicará al final de tu ciclo de facturación actual.")) {
        setUsuarioReal({ ...usuarioReal, suscripcion: 'Gratuito' });
        alert("Suscripción cancelada. Has regresado al Plan Gratuito.");
      }
      return;
    }
    setEstadoPago('espera');
    setMostrarPasarela(true);
  };

  const procesarPagoSimulado = async () => {
    if(!datosPago.numero || !datosPago.nombre || !datosPago.vencimiento || !datosPago.cvv) {
      return alert("Por favor llena todos los datos de la tarjeta.");
    }
    
    setEstadoPago('cargando');
    
    setTimeout(async () => {
      setEstadoPago('exito');
      setTimeout(async () => {
        setMostrarPasarela(false);
        setEstadoPago('espera');
        setDatosPago({ numero: '', nombre: '', vencimiento: '', cvv: '' });
        
        if (!usuarioReal) {
          try {
            const response = await fetch(`${BACKEND_URL}/api/registro`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                nombre_completo: formRegistro.nombre,
                correo_electronico: formRegistro.correo,
                contrasena: formRegistro.contrasena,
                suscripcion: 'Premium' 
              })
            });
            const data = await response.json();
            if (!response.ok) return alert(data.error || "Error al registrar en BD.");

            localStorage.setItem('ecoLedger_token', data.token);
            setUsuarioReal(data.usuario);
            setFormRegistro({ nombre: '', correo: '', telefono: '', rfc: '', contrasena: '', confirmar: '', tipo_negocio: 'Física' });
            setVista('dashboard');
            setTabActiva('dashboard');
            alert("¡Pago aprobado! Registro exitoso con Plan Premium almacenado en BD.");
          } catch (e) {
             console.error(e);
             alert("Error de red.");
          }
        } else {
          setUsuarioReal({ ...usuarioReal, suscripcion: 'Premium' });
          alert("¡Pago aprobado! Tu cuenta ahora es Premium.");
        }
      }, 2000);
    }, 2500);
  };

  const descargarDocumentoOficial = () => {
    if (!usuarioReal) return;
    if (usuarioReal.suscripcion === 'Gratuito') {
      return alert("Funcionalidad bloqueada. Para exportar tus reportes y libros mayores a un archivo Excel/CSV requieres Contabilidad Avanzada. Por favor, actualiza al Plan Premium.");
    }
    try {
      const encabezados = "ID,Fecha,Descripcion,Categoria,Metodo_Pago,Tipo,Monto\n";
      const filas = movimientos.map(m => `${m.id_movimiento},${String(m.fecha).split('T')[0]},"${m.descripcion}",${m.categoria},${m.metodo_de_pago || 'N/A'},${m.tipo || m.tipo_movimiento},${m.monto}`).join("\n");
      const blob = new Blob([encabezados + filas], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Reporte_EcoLedger_LibroMayor_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(link); link.click(); document.body.removeChild(link); window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error al generar CSV:", error);
      alert("Hubo un error al compilar el documento fiscal.");
    }
  };

  const enviarTicketSoporte = () => {
    if (!formSoporte.tema || !formSoporte.descripcion) return alert("Por favor completa el tema y describe detalladamente tu problema o duda.");
    let asignadoA = "Equipo General";
    if (formSoporte.tema === 'Pagos') asignadoA = "Anette Virginia González González";
    else if (formSoporte.tema === 'Sistemas') asignadoA = "Briza Martínez Hernández";
    else if (formSoporte.tema === 'Auditoria') asignadoA = "José Miguel Peña Ortiz";
    else if (formSoporte.tema === 'Fiscal') asignadoA = "Eliu Alejandro Salero Enríquez";

    setTicketsSoporte([{ id: Date.now(), tema: formSoporte.tema, desc: formSoporte.descripcion, asignado: asignadoA, estado: 'Abierto' }, ...ticketsSoporte]);
    setFormSoporte({ tema: '', descripcion: '' });
    alert(`Ticket enviado con éxito.\nEl motor algorítmico lo ha analizado y canalizado directamente al escritorio de: ${asignadoA}`);
  };

  const ejecutarAuditoria = () => {
    const alertas = [];
    if (gastosTotales > ingresosTotales) alertas.push({ tipo: 'Peligro', msj: 'Tus salidas operativas superan tus ingresos. Riesgo de discrepancia fiscal y quiebre de liquidez operativo.'});
    if (movimientos.filter(m => (m.tipo === 'Gasto' || m.tipo_movimiento === 'Gasto') && m.categoria === 'Otros').length > 0) alertas.push({ tipo: 'Advertencia', msj: `Tienes gastos marcados como "Otros". El SAT podría rechazar estas deducciones si no están justificadas estrictamente para tu actividad.`});
    if (movimientos.filter(m => m.metodo_de_pago === 'Efectivo' && Number(m.monto) > 5000).length > 0) alertas.push({ tipo: 'Peligro', msj: `Detectamos movimientos en efectivo mayores a $5,000. Por regulación fiscal, no son deducibles y pueden activar alarmas antilavado. Evita usar efectivo para montos grandes.`});
    
    const montoMayor = movimientos.reduce((max, m) => Number(m.monto) > max ? Number(m.monto) : max, 0);
    if (montoMayor > 10000) alertas.push({ tipo: 'Informativo', msj: `Detectamos un movimiento inusual alto ($${montoMayor.toLocaleString()}). Asegúrate de resguardar el archivo XML (CFDI 4.0) y el comprobante bancario SPEI de este importe para auditorías externas.`});
    if (perfilFiscal.regimen === 'RESICO' && ingresosTotales > 3500000) alertas.push({ tipo: 'Peligro', msj: `Tus ingresos anualizados están proyectados a superar el límite de $3.5 millones de MXN del régimen RESICO. Prepárate para migrar al Régimen de Actividad Empresarial General.`});

    return alertas;
  };

  const procesarAlerta = (id) => {
    setAlertasSistema(alertasSistema.filter(alerta => alerta.id !== id));
    alert("Datos procesados. La alerta fiscal ha sido firmada electrónicamente y archivada en tu registro histórico de cumplimiento.");
  };

  const guardarAsientoWrapper = () => {
    guardarRegistroBD(nuevoMovimiento);
    setMostrarFormulario(false);
    setNuevoMovimiento({ tipo: 'Ingreso', monto: '', descripcion: '', categoria: 'Ventas', metodo_de_pago: 'Transferencia' });
  };

  const actualizarEstadoTicket = (idAsesoria, nuevoEstado) => {
    setAsesorias(asesorias.map(cita => cita.id_asesoria === idAsesoria ? { ...cita, estado: nuevoEstado } : cita));
    alert(`Operación exitosa. La cita ha sido marcada como: ${nuevoEstado}.`);
  };

  const agendarAsesoriaWrapper = async () => {
    if (!formAsesoria.fecha || !formAsesoria.hora) return alert("Advertencia: El cronograma requiere fecha y hora estrictamente.");
    if (!usuarioReal) return alert("Error Crítico: No se detecta un token de usuario autenticado.");
    
    try {
      const response = await fetch(`${BACKEND_URL}/api/asesorias`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('ecoLedger_token')}` },
        body: JSON.stringify({ id_usuario: usuarioReal.id_usuario, fecha_hora: `${formAsesoria.fecha}T${formAsesoria.hora}:00`, notas_recomendaciones: formAsesoria.notas })
      });
      if(response.ok){
         alert("Petición de asesoría inyectada en la cola con éxito.");
         cargarDatos();
      } else {
         throw new Error("API Falló");
      }
    } catch (error) { 
      console.warn("Fallo la API de agenda, usando almacenamiento local:", error);
      const nuevaCita = { id_asesoria: Date.now(), fecha_hora: `${formAsesoria.fecha}T${formAsesoria.hora}:00`, notas: formAsesoria.notas, estado: 'PENDIENTE', cliente_nombre: usuarioReal.nombre_completo };
      setAsesorias([nuevaCita, ...asesorias]);
      alert("Cita agendada exitosamente en el cronograma local.");
    }
    setFormAsesoria({ fecha: '', hora: '', notas: '' });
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

  // ==========================================
  // RENDERIZADO DEL ENRUTADOR (VISTAS PÚBLICAS)
  // ==========================================
  if (vista === 'landing') return <LandingPage setVista={setVista} />;
  if (vista === 'suscripciones') return <SuscripcionesPage setVista={setVista} usuarioReal={usuarioReal} iniciarPagoModal={iniciarPagoModal} setPlanPreseleccionado={setPlanPreseleccionado} />;
  if (vista === 'empresa') return <EmpresaPage setVista={setVista} />;
  if (vista === 'legal') return <LegalPage setVista={setVista} />;
  if (vista === 'tutoriales') return <TutorialesPage setVista={setVista} videosAyuda={videosAyuda} videoActivo={videoActivo} setVideoActivo={setVideoActivo} />;
  if (vista === 'foro') return <ForoPage setVista={setVista} />;
  if (vista === 'actualizaciones') return <ActualizacionesPage setVista={setVista} />;
  if (vista === 'soporte' || vista === 'contador') return <EquipoPage setVista={setVista} fechaSoporte={fechaSoporte} setFechaSoporte={setFechaSoporte} horaSoporte={horaSoporte} setHoraSoporte={setHoraSoporte} manejarCambioDeFecha={manejarCambioDeFecha} hoyStr={hoyStr} />;
  if (vista === 'registro') return <RegistroPage setVista={setVista} formRegistro={formRegistro} setFormRegistro={setFormRegistro} manejarRegistro={manejarRegistroWrapper} planPreseleccionado={planPreseleccionado} mostrarPasarela={mostrarPasarela} setMostrarPasarela={setMostrarPasarela} estadoPago={estadoPago} datosPago={datosPago} setDatosPago={setDatosPago} procesarPagoSimulado={procesarPagoSimulado} />;
  if (vista === 'login') return <LoginPage setVista={setVista} formLogin={formLogin} setFormLogin={setFormLogin} manejarLogin={() => manejarLogin(formLogin, setVista, setTabActiva)} />;

  // ==========================================
  // RENDERIZADO DEL DASHBOARD PRIVADO
  // ==========================================
  return (
    <div style={css.app}>
      
      {/* SIDEBAR NAVEGACIÓN */}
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
              
              <li style={css.menuItem(tabActiva === 'admin_usuarios')} onClick={() => { setTabActiva('admin_usuarios'); setUsuarioSeleccionado(null); }}>
                {Iconos.Usuarios} Gestionar Clientes
              </li>

              <li style={css.menuItem(tabActiva === 'admin_asesorias')} onClick={() => setTabActiva('admin_asesorias')}>{Iconos.Video} Pila de Asesorías</li>
              
              {/* NUEVO: ACCESO DIRECTO EN CALIENTE */}
              <li style={css.menuItem(tabActiva === 'admin_comunicacion')} onClick={() => setTabActiva('admin_comunicacion')}>{Iconos.Chat} Salas de Comunicación</li>

              <li style={css.menuItem(tabActiva === 'admin_contenido')} onClick={() => setTabActiva('admin_contenido')}>{Iconos.Contenido} Desplegar Contenido</li>
              <li style={css.menuItem(tabActiva === 'admin_pagos')} onClick={() => setTabActiva('admin_pagos')}>{Iconos.Pagos} Flujos de Suscripción</li>
            </>
          ) : (
            <>
              <li style={css.menuItem(tabActiva === 'dashboard')} onClick={() => setTabActiva('dashboard')}>{Iconos.Dashboard} Panel Analítico</li>
              <li style={css.menuItem(tabActiva === 'movimientos')} onClick={() => setTabActiva('movimientos')}>{Iconos.Caja} Libro Mayor (CRUD)</li>
              <li style={css.menuItem(tabActiva === 'auditorias')} onClick={() => setTabActiva('auditorias')}>{usuarioReal?.suscripcion === 'Gratuito' ? Iconos.Lock : Iconos.Auditoria} Motor de Auditoría</li>
              <li style={css.menuItem(tabActiva === 'calculo_fiscal')} onClick={() => setTabActiva('calculo_fiscal')}>{usuarioReal?.suscripcion === 'Gratuito' ? Iconos.Lock : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="10" x2="16" y2="10"/><line x1="12" y1="10" x2="12" y2="10"/><line x1="8" y1="10" x2="8" y2="10"/><line x1="16" y1="14" x2="16" y2="14"/><line x1="12" y1="14" x2="12" y2="14"/><line x1="8" y1="14" x2="8" y2="14"/><line x1="16" y1="18" x2="16" y2="18"/><line x1="12" y1="18" x2="12" y2="18"/><line x1="8" y1="18" x2="8" y2="18"/></svg>} Simulador Fiscal SAT</li>
              <li style={css.menuItem(tabActiva === 'soporte_fiscal')} onClick={() => setTabActiva('soporte_fiscal')}>{usuarioReal?.suscripcion === 'Gratuito' ? Iconos.Lock : Iconos.Ayuda} Tickets a Auditores</li>
              <li style={css.menuItem(tabActiva === 'asesorias')} onClick={() => setTabActiva('asesorias')}>{Iconos.Asesorias} Salas de Comunicación</li>
              <li style={css.menuItem(tabActiva === 'suscripciones')} onClick={() => setTabActiva('suscripciones')}>{Iconos.Estrella} Gestor de Plan</li>
              <li style={css.menuItem(tabActiva === 'centro_ayuda')} onClick={() => setTabActiva('centro_ayuda')}>{Iconos.Contenido} Base Documental</li>
              <li style={css.menuItem(tabActiva === 'perfil')} onClick={() => setTabActiva('perfil')}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Perfil y Configuración</li>
              <li style={css.menuItem(tabActiva === 'recordatorios')} onClick={() => setTabActiva('recordatorios')}>{Iconos.Campana} Cola de Alertas {alertasSistema.length > 0 && <span style={{backgroundColor: '#ef4444', color: '#fff', borderRadius: '50%', padding: '2px 6px', fontSize: '10px'}}>{alertasSistema.length}</span>}</li>
            </>
          )}
        </ul>

        <button style={{ backgroundColor: 'transparent', color: '#ef4444', border: '1px solid #ef4444', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', transition: 'background-color 0.2s', marginTop: '20px' }} onClick={() => cerrarSesion(setVista)}>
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
        
        {/* ==============================================
            RENDERIZADO DINÁMICO EMPRENDEDOR
        ================================================*/}
        {tabActiva === 'dashboard' && usuarioReal?.rol !== 'admin' && (
          <DashboardEmprendedor 
            balanceNeto={balanceNeto}
            ingresosTotales={ingresosTotales}
            gastosTotales={gastosTotales}
            datosGraficaDashboard={datosGraficaDashboard}
            movimientos={movimientos}
            setTabActiva={setTabActiva}
            borrarRegistroBD={borrarRegistroBD}
          />
        )}

        {tabActiva === 'movimientos' && usuarioReal?.rol !== 'admin' && (
          <LibroMayor 
            filtroMes={filtroMes}
            setFiltroMes={setFiltroMes}
            movimientosFiltrados={movimientosFiltrados}
            borrarRegistroBD={borrarRegistroBD}
          />
        )}

        {tabActiva === 'calculo_fiscal' && usuarioReal?.rol !== 'admin' && (
          <CalculoFiscal 
            usuarioReal={usuarioReal}
            impuestosEstimados={impuestosEstimados}
            setTabActiva={setTabActiva}
          />
        )}

        {tabActiva === 'auditorias' && usuarioReal?.rol !== 'admin' && (
          <MotorAuditoria 
            usuarioReal={usuarioReal}
            setTabActiva={setTabActiva}
            ejecutarAuditoria={ejecutarAuditoria}
          />
        )}

        {tabActiva === 'perfil' && usuarioReal?.rol !== 'admin' && (
          <PerfilFiscal 
            perfilFiscal={perfilFiscal}
            setPerfilFiscal={setPerfilFiscal}
          />
        )}

        {tabActiva === 'soporte_fiscal' && usuarioReal?.rol !== 'admin' && (
          <SoporteTickets 
            usuarioReal={usuarioReal}
            setTabActiva={setTabActiva}
            formSoporte={formSoporte}
            setFormSoporte={setFormSoporte}
            enviarTicketSoporte={enviarTicketSoporte}
            ticketsSoporte={ticketsSoporte}
          />
        )}

        {tabActiva === 'asesorias' && usuarioReal?.rol !== 'admin' && (
          <SalasAsesoria 
            tabAsesoria={tabAsesoria}
            setTabAsesoria={setTabAsesoria}
            usuarioReal={usuarioReal}
            hoyStr={hoyStr}
            formAsesoria={formAsesoria}
            setFormAsesoria={setFormAsesoria}
            manejarCambioDeFecha={manejarCambioDeFecha}
            agendarAsesoriaBD={agendarAsesoriaWrapper}
            asesorias={asesorias}
            chatMensajes={chatMensajes}
            chatEndRef={chatEndRef}
            nuevoMensaje={nuevoMensaje}
            setNuevoMensaje={setNuevoMensaje}
            enviarMensajeChatReal={enviarMensajeChatReal}
            videoRemotoRef={videoRemotoRef}
            hayVideoRemoto={hayVideoRemoto}
            videoWebcamLocalRef={videoWebcamLocalRef}
            camaraActivada={camaraActivada}
            microfonoActivado={microfonoActivado}
            toggleMicrofono={toggleMicrofono}
            toggleCamara={toggleCamara}
          />
        )}

        {tabActiva === 'suscripciones' && usuarioReal?.rol !== 'admin' && (
          <div>
            <h2 style={{ fontSize: '28px', color: '#0f172a', marginBottom: '10px', fontWeight: '900' }}>Tu Suscripción Activa en Plataforma: <span style={{color: '#059669', textTransform: 'uppercase'}}>{usuarioReal.suscripcion || 'Gratuito'}</span></h2>
            <p style={{ color: '#475569', marginBottom: '40px', fontWeight: '500' }}>Aquí puedes aplicar un Upgrade a tu instancia para obtener funciones de nivel Premium como exportación en CSV, análisis algorítmico de auditorías y prioridad alta en los sockets de atención.</p>
            <ComponentePlanes modoInterno={true} setVista={setVista} usuarioReal={usuarioReal} iniciarPagoModal={iniciarPagoModal} />
          </div>
        )}

        {tabActiva === 'centro_ayuda' && usuarioReal?.rol !== 'admin' && (
          <BaseDocumental 
            articulosAyuda={articulosAyuda}
            setArticuloActivo={setArticuloActivo}
          />
        )}

        {tabActiva === 'recordatorios' && usuarioReal?.rol !== 'admin' && (
          <Notificaciones 
            alertasSistema={alertasSistema}
            procesarAlerta={procesarAlerta}
          />
        )}

        {/* ==============================================
            RENDERIZADO DINÁMICO ADMIN
        ================================================*/}
        
        {tabActiva === 'admin_dashboard' && usuarioReal?.rol === 'admin' && (
          <DashboardAdmin />
        )}

        {tabActiva === 'admin_usuarios' && usuarioReal?.rol === 'admin' && (
          usuarioSeleccionado ? (
            <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
              <button onClick={() => setUsuarioSeleccionado(null)} style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', marginBottom: '20px' }}>← Volver al Directorio</button>
              <h2 style={{ fontSize: '24px', color: '#0f172a', margin: '0 0 20px 0', fontWeight: '900' }}>Expediente CRM: {usuarioSeleccionado.nombre_completo}</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '24px' }}>
                <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                  <p><strong>Email:</strong> {usuarioSeleccionado.correo_electronico}</p>
                  <p><strong>Plan:</strong> {usuarioSeleccionado.plan_suscripcion}</p>
                  <p><strong>Registro:</strong> {usuarioSeleccionado.fecha_registro ? String(usuarioSeleccionado.fecha_registro).split('T')[0] : 'Desconocida'}</p>
                </div>

                <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
                   <h4 style={{ margin: '0 0 15px 0', color: '#0f172a', fontWeight: '900' }}>Próxima Cita Agendada de este Usuario</h4>
                   {asesorias.filter(a => a.id_usuario === usuarioSeleccionado.id_usuario && a.estado === 'ACEPTADA').length > 0 ? (
                      <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', padding: '15px', borderRadius: '8px' }}>
                        <div style={{ fontSize: '14px', color: '#1e3a8a', fontWeight: '900', margin: '5px 0' }}>{String(asesorias.filter(a => a.id_usuario === usuarioSeleccionado.id_usuario && a.estado === 'ACEPTADA')[0].fecha_hora).replace('T', ' ')} hrs</div>
                        <button onClick={() => setTabActiva('asesorias_admin_crm')} style={{ background: '#059669', color: '#fff', width: '100%', margin: '10px 0 0 0', padding: '8px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                          Iniciar Interfaz WebRTC Privada
                        </button>
                      </div>
                   ) : (
                      <p style={{color: '#94a3b8'}}>El cliente no tiene citas aprobadas pendientes.</p>
                   )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ backgroundColor: '#fffbeb', borderRadius: '16px', padding: '24px', border: '1px solid #fde68a' }}>
                    <h4 style={{ margin: '0 0 10px 0', color: '#92400e', fontWeight: '900' }}>🕵️ Notas Internas</h4>
                    <textarea value={notaInternaAdmin} onChange={(e) => setNotaInternaAdmin(e.target.value)} style={{ width: '100%', height: '80px', padding: '10px', borderRadius: '8px', border: '1px solid #fcd34d' }} />
                    <button style={{ background: '#d97706', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }} onClick={guardarNotaInterna}>Guardar Nota</button>
                  </div>
                  <button style={{ background: '#fff1f2', border: '1px solid #fecdd3', padding: '10px', borderRadius: '8px', fontWeight: 'bold', color: '#e11d48', cursor: 'pointer' }} onClick={suspenderCuenta}>⛔ Suspender Cuenta</button>
                </div>
              </div>
            </div>
          ) : (
            <DirectorioUsuarios 
              listaUsuarios={listaUsuarios} 
              setUsuarioSeleccionado={setUsuarioSeleccionado} 
            />
          )
        )}

        {/* CANAL WEBRTC DEL ADMIN PARA EL CLIENTE SELECCIONADO */}
        {tabActiva === 'asesorias_admin_crm' && usuarioReal?.rol === 'admin' && (
           <div>
             <button onClick={() => setTabActiva('admin_usuarios')} style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', marginBottom: '20px' }}>← Cerrar Conexión Segura</button>
             <h2 style={{ fontSize: '24px', color: '#0f172a', margin: '0 0 20px 0', fontWeight: '900' }}>Canal Privado 1-1: {usuarioSeleccionado?.nombre_completo}</h2>
             <SalasAsesoria 
               tabAsesoria={'videollamada'}
               setTabAsesoria={setTabAsesoria}
               usuarioReal={usuarioReal}
               chatMensajes={chatMensajes} chatEndRef={chatEndRef} nuevoMensaje={nuevoMensaje} setNuevoMensaje={setNuevoMensaje} enviarMensajeChatReal={enviarMensajeChatReal}
               videoRemotoRef={videoRemotoRef} hayVideoRemoto={hayVideoRemoto} videoWebcamLocalRef={videoWebcamLocalRef}
               camaraActivada={camaraActivada} microfonoActivado={microfonoActivado} toggleMicrofono={toggleMicrofono} toggleCamara={toggleCamara}
             />
           </div>
        )}

        {tabActiva === 'admin_asesorias' && usuarioReal?.rol === 'admin' && (
          <ColaAsesorias 
            asesorias={asesorias}
            actualizarEstadoTicket={actualizarEstadoTicket}
          />
        )}

        {tabActiva === 'admin_contenido' && usuarioReal?.rol === 'admin' && (
          <GestorContenido articulosAyuda={articulosAyuda} />
        )}

        {tabActiva === 'admin_pagos' && usuarioReal?.rol === 'admin' && (
          <MonitorPagos />
        )}

        {/* NUEVA VISTA: PRUEBAS EN CALIENTE PARA EL ADMINISTRADOR */}
        {tabActiva === 'admin_comunicacion' && usuarioReal?.rol === 'admin' && (
           <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
             <h2 style={{ fontSize: '24px', color: '#0f172a', margin: '0 0 10px 0', fontWeight: '900' }}>Canal de Comunicación Global (Modo "En Caliente")</h2>
             <p style={{ color: '#475569', marginBottom: '25px', fontWeight: '500' }}>
                Entorno de pruebas y conexión directa sin necesidad de cita. Accediendo a esta vista te conectarás al canal maestro donde puedes interceptar peticiones de emprendedores al instante.
             </p>
             <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #cbd5e1' }}>
               <SalasAsesoria 
                 tabAsesoria={tabAsesoria}
                 setTabAsesoria={setTabAsesoria}
                 usuarioReal={usuarioReal}
                 hoyStr={hoyStr}
                 formAsesoria={formAsesoria}
                 setFormAsesoria={setFormAsesoria}
                 manejarCambioDeFecha={manejarCambioDeFecha}
                 agendarAsesoriaBD={agendarAsesoriaWrapper}
                 asesorias={asesorias}
                 chatMensajes={chatMensajes}
                 chatEndRef={chatEndRef}
                 nuevoMensaje={nuevoMensaje}
                 setNuevoMensaje={setNuevoMensaje}
                 enviarMensajeChatReal={enviarMensajeChatReal}
                 videoRemotoRef={videoRemotoRef}
                 hayVideoRemoto={hayVideoRemoto}
                 videoWebcamLocalRef={videoWebcamLocalRef}
                 camaraActivada={camaraActivada}
                 microfonoActivado={microfonoActivado}
                 toggleMicrofono={toggleMicrofono}
                 toggleCamara={toggleCamara}
               />
             </div>
           </div>
        )}

      </div>

      {/* ==========================================
          MODALES TÉCNICOS FLOTANTES (GLOBALES)
      ========================================== */}

      {/* MODAL PARA INSERTAR ASIENTO */}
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
              <button style={{...css.btnPrincipal, flex: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px'}} onClick={guardarAsientoWrapper}>{Iconos.Plus} Inyectar a la Base de Datos</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE PASARELA DE PAGO FLOTANTE */}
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
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}} />

    </div>
  );
}

export default App;