import { css } from '../assets/utils/theme';
import { NavBarPublica } from '../components/NavBarPublica';
import { FooterMenu } from '../components/FooterMenu';

export const ActualizacionesPage = ({ setVista }) => {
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
};