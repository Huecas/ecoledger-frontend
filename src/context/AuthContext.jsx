import { createContext, useContext, useState } from 'react';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [usuarioReal, setUsuarioReal] = useState(null);

  const manejarLogin = async (formLogin, setVista, setTabActiva) => {
    if (!formLogin.correo || !formLogin.contrasena) return alert("Por favor, ingresa tu correo y contraseña.");
    
    // Validamos que el campo no esté vacío si es admin
    if (formLogin.rol === 'admin' && !formLogin.token2FA) {
      return alert("Acceso Denegado: Por favor ingresa el Token de 6 dígitos.");
    }

    try {
      // CONEXIÓN 100% REAL A TU BACKEND USANDO LA VARIABLE DE ENTORNO
      const respuesta = await fetch(`${BACKEND_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          correo: formLogin.correo,
          contrasena: formLogin.contrasena,
          rol: formLogin.rol,
          token2FA: formLogin.token2FA // <-- ¡ESTO FALTABA! Ahora sí lo mandamos
        })
      });

      const data = await respuesta.json();

      // Si el backend rechaza la entrada, mostramos el error exacto (ej. Contraseña incorrecta)
      if (!respuesta.ok) {
        return alert(data.error || "Error al iniciar sesión. Verifica tus credenciales.");
      }

      // Guardamos el token JWT para mantener la sesión
      if (data.token) {
        localStorage.setItem('ecoLedger_token', data.token);
      }

      // INYECTAMOS LA DATA REAL AL ESTADO
      setUsuarioReal(data.usuario);
      setVista('dashboard');
      setTabActiva(data.usuario.rol === 'admin' ? 'admin_dashboard' : 'dashboard');
      
    } catch (error) {
      console.error("Error en conexión de Login:", error);
      alert("No se pudo conectar con el servidor backend. Verifica que Node.js esté corriendo.");
    }
  };

  const cerrarSesion = (setVista) => {
    localStorage.removeItem('ecoLedger_token');
    setUsuarioReal(null);
    setVista('landing');
  };

  return (
    <AuthContext.Provider value={{ usuarioReal, setUsuarioReal, manejarLogin, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
};