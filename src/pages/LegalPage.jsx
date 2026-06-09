import { css } from '../assets/utils/theme';
import { NavBarPublica } from '../components/NavBarPublica';
import { FooterMenu } from '../components/FooterMenu';

export const LegalPage = ({ setVista }) => {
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
};