import { css } from '../assets/utils/theme';
import { Iconos } from '../assets/utils/icons';
import { NavBarPublica } from '../components/NavBarPublica';
import { FooterMenu } from '../components/FooterMenu';

export const EmpresaPage = ({ setVista }) => {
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
};