import { css } from '../../assets/utils/theme';
import { Iconos } from '../../assets/utils/icons';

export const BaseDocumental = ({ articulosAyuda, setArticuloActivo }) => {
  return (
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
  );
};