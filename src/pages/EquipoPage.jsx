import { useState } from 'react';
import { css } from '../assets/utils/theme';
import { Iconos } from '../assets/utils/icons';
import { NavBarPublica } from '../components/NavBarPublica';
import { FooterMenu } from '../components/FooterMenu';

export const EquipoPage = ({ setVista }) => {
  const [fechaSoporte, setFechaSoporte] = useState('');
  const [horaSoporte, setHoraSoporte] = useState('');
  const hoyStr = new Date().toISOString().split('T')[0];

  const manejarCambioDeFecha = (evento, setterDeFecha) => {
    const valorFecha = evento.target.value;
    if (!valorFecha) return setterDeFecha('');
    const [anio, mes, dia] = valorFecha.split('-');
    const fechaEvaluada = new Date(anio, mes - 1, dia);
    const diaDeLaSemana = fechaEvaluada.getDay();
    if (diaDeLaSemana === 0 || diaDeLaSemana === 6) {
      alert("Violación de política operativa: El sistema restringe la programación a días hábiles (Lunes a Viernes).");
      setterDeFecha('');
    } else { 
      setterDeFecha(valorFecha); 
    }
  };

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
};