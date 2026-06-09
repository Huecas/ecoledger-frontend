import { css } from '../assets/utils/theme';
import { NavBarPublica } from '../components/NavBarPublica';
import { FooterMenu } from '../components/FooterMenu';

export const ForoPage = ({ setVista }) => {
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
};