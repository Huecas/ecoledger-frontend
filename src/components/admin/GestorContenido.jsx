import { css } from '../../assets/utils/theme';
import { Iconos } from '../../assets/utils/icons';

export const GestorContenido = ({ articulosAyuda }) => {
  return (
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
                  <tr key={art.id}>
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
  );
};