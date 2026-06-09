import { css } from '../assets/utils/theme';
import { Iconos } from '../assets/utils/icons';
import { NavBarPublica } from '../components/NavBarPublica';
import { FooterMenu } from '../components/FooterMenu';

export const LandingPage = ({ setVista }) => {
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
};