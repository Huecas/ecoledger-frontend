import { useState } from 'react';
import { css } from '../assets/utils/theme';
import { Iconos } from '../assets/utils/icons';
import { NavBarPublica } from '../components/NavBarPublica';
import { FooterMenu } from '../components/FooterMenu';

export const TutorialesPage = ({ setVista }) => {
  const [videoActivo, setVideoActivo] = useState(null);

  const videosAyuda = [
    { id: 4, tipo: 'video', titulo: 'Guía: Implementación del Libro Mayor', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80', tag: 'Tutoriales', duracion: '11:42', url: 'https://www.youtube.com/embed/hCBdFGsltTs?autoplay=1' }, 
    { id: 5, tipo: 'video', titulo: 'Generación de Reportes de Flujo', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80', tag: 'Tutoriales', duracion: '14:26', url: 'https://www.youtube.com/embed/V4js4gXsnl8?autoplay=1' },
    { id: 6, tipo: 'video', titulo: 'Sincronización para Declaración Anual', img: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500&q=80', tag: 'Tutoriales', duracion: '24:05', url: 'https://www.youtube.com/embed/ldvKl7uzmv8?autoplay=1' }
  ];

  return (
    <div style={css.layout}>
      <NavBarPublica setVista={setVista} />
      <div style={css.headerCorporativo}>
        <h1 style={{ fontSize: '42px', margin: '0 0 15px 0', fontWeight: '900' }}>Tutoriales Operativos</h1>
        <p style={{ color: '#cbd5e1', fontSize: '18px', fontWeight: '500' }}>Capacitación técnica sobre el entorno EcoLedger.</p>
      </div>
      <div style={css.seccionGris}>
        <div style={{ maxWidth: '1000px', width: '100%' }}>
          <h2 style={{ color: '#0f172a', marginBottom: '30px', fontWeight: '800' }}>Listado de Reproducción Técnica</h2>
          <div style={css.cardGrid}>
            {videosAyuda.map(vid => (
              <div key={vid.id} style={css.mediaCard} onClick={() => setVideoActivo(vid)}>
                <div style={{ height: '160px', backgroundImage: `url(${vid.img})`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.5)' }} />
                  <div style={{ zIndex: 10 }}>{Iconos.Play}</div>
                  <span style={{ position: 'absolute', bottom: '10px', right: '10px', backgroundColor: 'rgba(0,0,0,0.8)', color: '#fff', fontSize: '12px', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold' }}>{vid.duracion}</span>
                </div>
                <div style={{ padding: '20px' }}>
                  <span style={{ color: '#059669', fontSize: '12px', fontWeight: '800', textTransform: 'uppercase' }}>{vid.tag}</span>
                  <h4 style={{ margin: '10px 0', color: '#0f172a', fontSize: '18px', fontWeight: '800' }}>{vid.titulo}</h4>
                  <button style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 'bold', cursor: 'pointer', padding: 0, marginTop: '10px', fontSize: '14px' }}>Ver Tutorial Interactivo →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <FooterMenu setVista={setVista} />

      {videoActivo && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.9)', backdropFilter: 'blur(5px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }} onClick={() => setVideoActivo(null)}>
          <div style={{ backgroundColor: '#000', borderRadius: '16px', width: '90%', maxWidth: '800px', aspectRatio: '16/9', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setVideoActivo(null)} style={{ position: 'absolute', top: '-40px', right: '0', background: 'none', color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold', fontSize: '16px' }}>
              {Iconos.Cerrar} Cerrar Video
            </button>
            <iframe width="100%" height="100%" src={videoActivo.url} title={videoActivo.titulo} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen style={{ borderRadius: '16px' }}></iframe>
          </div>
        </div>
      )}
    </div>
  );
};