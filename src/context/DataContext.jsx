import { createContext, useContext, useState } from 'react';
import { apiService } from '../services/apiService';
import { useAuth } from './AuthContext';

const DataContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const { usuarioReal } = useAuth();
  const [movimientos, setMovimientos] = useState([]);
  const [asesorias, setAsesorias] = useState([]);
  const [listaUsuarios, setListaUsuarios] = useState([]);

  const cargarDatos = async () => {
    try {
      const datosMov = await apiService.obtenerMovimientos();
      setMovimientos(Array.isArray(datosMov) ? datosMov : []);

      const datosCitas = await apiService.obtenerAsesorias();
      setAsesorias(Array.isArray(datosCitas) ? datosCitas : []);

      if (usuarioReal?.rol === 'admin') {
        const datosUsr = await apiService.obtenerUsuarios();
        setListaUsuarios(Array.isArray(datosUsr) ? datosUsr : []);
      }
    } catch (error) {
      console.warn("Fallo en API, cargando entorno local seguro.", error);
    }
  };

  const guardarRegistroBD = async (nuevoMovimiento) => {
    try {
      await apiService.crearMovimiento(nuevoMovimiento);
      cargarDatos();
    } catch (error) {
      console.warn("Aplicando fallback local.", error);
      const mockLog = { ...nuevoMovimiento, id_movimiento: Date.now(), fecha: new Date().toISOString() };
      setMovimientos([mockLog, ...movimientos]);
    }
  };

  const borrarRegistroBD = async (id) => {
    if (!window.confirm('¿Estás seguro de querer purgar este asiento permanentemente?')) return;
    try {
      await apiService.eliminarMovimiento(id);
      cargarDatos();
    } catch (error) {
      console.warn("Error al eliminar registro:", error);
      setMovimientos(movimientos.filter(m => m.id_movimiento !== id));
    }
  };

  return (
    <DataContext.Provider value={{ 
      movimientos, asesorias, setAsesorias, listaUsuarios, 
      cargarDatos, guardarRegistroBD, borrarRegistroBD 
    }}>
      {children}
    </DataContext.Provider>
  );
};