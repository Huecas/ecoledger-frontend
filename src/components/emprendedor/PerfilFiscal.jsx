import { css } from '../../assets/utils/theme';

export const PerfilFiscal = ({ perfilFiscal, setPerfilFiscal }) => {
  return (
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
  );
};