import { css } from '../assets/utils/theme';
import { NavBarPublica } from '../components/NavBarPublica';
import { ComponentePlanes } from '../components/ComponentePlanes';
import { FooterMenu } from '../components/FooterMenu';

export const SuscripcionesPage = ({ setVista, usuarioReal, iniciarPagoModal, setPlanPreseleccionado }) => {
  return (
    <div style={css.layout}>
      <NavBarPublica setVista={setVista} />
      <div style={css.headerCorporativo}>
        <h1 style={{ fontSize: '42px', margin: '0 0 15px 0', fontWeight: '900' }}>Suscripciones y Planes</h1>
        <p style={{ color: '#cbd5e1', fontSize: '18px', fontWeight: '500' }}>Sistemas de suscripción diseñados para escalar junto a tu negocio verde.</p>
      </div>
      <div style={css.seccionGris}>
        <ComponentePlanes modoInterno={false} setVista={setVista} usuarioReal={usuarioReal} iniciarPagoModal={iniciarPagoModal} setPlanPreseleccionado={setPlanPreseleccionado} />
      </div>
      <FooterMenu setVista={setVista} />
    </div>
  );
};