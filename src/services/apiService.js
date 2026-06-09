// Si existe la variable de entorno la usa, si no, usa localhost por defecto
const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
const API_URL = `${BASE_URL}/api`;

const getHeaders = () => {
  const token = localStorage.getItem('ecoLedger_token');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
};

export const apiService = {
  obtenerMovimientos: async () => {
    const res = await fetch(`${API_URL}/movimientos`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Error al obtener movimientos');
    return res.json();
  },
  
  crearMovimiento: async (movimiento) => {
    const res = await fetch(`${API_URL}/movimientos`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(movimiento)
    });
    if (!res.ok) throw new Error('Error al crear movimiento');
    return res.json();
  },

  eliminarMovimiento: async (id) => {
    const res = await fetch(`${API_URL}/movimientos/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Error al eliminar movimiento');
    return true;
  },

  obtenerAsesorias: async () => {
    const res = await fetch(`${API_URL}/asesorias`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Error al obtener asesorías');
    return res.json();
  },

  crearAsesoria: async (datos) => {
    const res = await fetch(`${API_URL}/asesorias`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(datos)
    });
    if (!res.ok) throw new Error('Error al crear asesoría');
    return res.json();
  },

  obtenerUsuarios: async () => {
    const res = await fetch(`${API_URL}/usuarios`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Error al obtener usuarios');
    return res.json();
  }
};