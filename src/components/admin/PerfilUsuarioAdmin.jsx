import { useState, useMemo } from 'react';
import { css } from '../../assets/utils/theme';
import { Iconos } from '../../assets/utils/icons';
import { useData } from '../../context/DataContext';

export const PerfilUsuarioAdmin = ({ usuario, setUsuarioSeleccionado }) => {
  const { movimientos } = useData();

  // ==========================================
  // LÓGICA FINANCIERA (SOLO PARA CLIENTES)
  // ==========================================
  const movimientosUsuario = useMemo(() => {
    // Si es admin, abortamos el filtro porque no tiene libro mayor
    if (usuario.rol === 'admin') return [];
    return movimientos.filter(m => m.id_usuario === usuario.id_usuario);
  }, [movimientos, usuario.id_usuario, usuario.rol]);

  const ingresosTotales = movimientosUsuario.filter(m => m.tipo_movimiento === 'Ingreso').reduce((sum, m) => sum + Number(m.monto), 0);
  const gastosTotales = movimientosUsuario.filter(m => m.tipo_movimiento === 'Gasto').reduce((sum, m) => sum + Number(m.monto), 0);
  const balanceNeto = ingresosTotales - gastosTotales;

  const [notaInterna, setNotaInterna] = useState('El cliente presenta inconsistencias en los tickets de la semana 2. Revisar facturas CFDI 4.0.');
  const [alertas] = useState([
    { id: 1, tipo: 'Peligro', msj: 'Reporta más gastos que ingresos este mes.' }
  ]);

  const manejarDescargaAdmin = () => {
    try {
      const encabezados = "ID,Fecha,Descripcion,Categoria,Metodo_Pago,Tipo,Monto\n";
      const filas = movimientosUsuario.map(m => `${m.id_movimiento},${String(m.fecha).split('T')[0]},"${m.descripcion}",${m.categoria},${m.metodo_de_pago || 'N/A'},${m.tipo_movimiento},${m.monto}`).join("\n");
      const blob = new Blob([encabezados + filas], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Auditoria_${usuario.nombre_completo.replace(/\s+/g, '_')}_EcoLedger.csv`;
      document.body.appendChild(link); link.click(); document.body.removeChild(link); window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error en la descarga del CSV:", error);
      alert("Error al extraer la base de datos del usuario.");
    }
  };

  // ==========================================
  // VISTA 1: FICHA DE PERSONAL (SI ES ADMIN)
  // ==========================================
  if (usuario.rol === 'admin') {
    return (
      <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
        {/* CABECERA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
          <button 
            onClick={() => setUsuarioSeleccionado(null)} 
            style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold', color: '#475569', transition: 'all 0.2s' }}
          >
            ← Volver al Directorio
          </button>
          <h2 style={{ fontSize: '24px', color: '#0f172a', margin: 0, fontWeight: '900' }}>
            Ficha de Personal Institucional
          </h2>
        </div>

        {/* GRID DE STAFF */}
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          
          {/* 1. Tarjeta de Identidad Staff */}
          <div style={{ flex: 1, minWidth: '300px', backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', borderTop: '4px solid #0f172a', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#0f172a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold' }}>
                {usuario.nombre_completo.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 style={{ margin: '0 0 4px 0', fontSize: '18px', color: '#0f172a', fontWeight: '800' }}>{usuario.nombre_completo}</h3>
                <span style={{ fontSize: '12px', color: '#fff', backgroundColor: '#2563eb', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold' }}>Administrador del Sistema (Nivel 5)</span>
              </div>
            </div>
            <div style={{ fontSize: '14px', color: '#475569', lineHeight: '2' }}>
              <p style={{ margin: '5px 0' }}><strong>ID Credencial:</strong> #{usuario.id_usuario}</p>
              <p style={{ margin: '5px 0' }}><strong>Email Institucional:</strong> {usuario.correo_electronico}</p>
              <p style={{ margin: '5px 0' }}><strong>Departamento:</strong> {usuario.area_admin || 'Gestión Operativa y Mantenimiento'}</p>
              <p style={{ margin: '5px 0', color: '#94a3b8' }}>Incorporación al equipo: {String(usuario.fecha_registro).split('T')[0]}</p>
            </div>
          </div>

          {/* 2. Tarjeta de Permisos (Sustituye a Billing) */}
          <div style={{ flex: 1, minWidth: '300px', backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h4 style={{ margin: '0 0 15px 0', fontSize: '14px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '800' }}>Permisos y Seguridad</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '13px', color: '#334155', lineHeight: '2.5' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>✅ Acceso total a Bóveda de Usuarios y Logs transaccionales.</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>✅ Control de Infraestructura, API de Pagos y Módulos WebRTC.</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>✅ Bypass de Facturación (Nodo exento de cobro mensual).</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '15px', color: '#059669', fontWeight: 'bold' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                Validación de Token 2FA Activo en Base de Datos.
              </li>
            </ul>
          </div>

        </div>
      </div>
    );
  }

  // ==========================================
  // VISTA 2: EXPEDIENTE CRM (SI ES EMPRENDEDOR)
  // ==========================================
  return (
    <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
      {/* CABECERA Y BOTÓN DE REGRESO */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
        <button 
          onClick={() => setUsuarioSeleccionado(null)} 
          style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold', color: '#475569', transition: 'all 0.2s' }}
        >
          ← Volver al Directorio
        </button>
        <h2 style={{ fontSize: '24px', color: '#0f172a', margin: 0, fontWeight: '900' }}>
          Expediente Contable y CRM
        </h2>
      </div>

      {/* GRID DE 3 COLUMNAS PARA CLIENTES */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '24px', alignItems: 'start' }}>
        
        {/* COLUMNA IZQUIERDA: IDENTIDAD Y BILLING */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#0f172a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold' }}>
                {usuario.nombre_completo.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 style={{ margin: '0 0 4px 0', fontSize: '18px', color: '#0f172a', fontWeight: '800' }}>{usuario.nombre_completo}</h3>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '500', backgroundColor: '#f1f5f9', padding: '2px 8px', borderRadius: '4px' }}>Nodo #{usuario.id_usuario}</span>
              </div>
            </div>
            
            <div style={{ fontSize: '13px', color: '#475569', lineHeight: '1.8' }}>
              <p style={{ margin: '5px 0' }}><strong>Email:</strong> {usuario.correo_electronico}</p>
              <p style={{ margin: '5px 0' }}><strong>Negocio:</strong> {usuario.tipo_negocio || 'Sostenible General'}</p>
              <p style={{ margin: '5px 0' }}><strong>RFC:</strong> {usuario.rfc || 'Pendiente_Carga'}</p>
              <p style={{ margin: '5px 0', color: '#94a3b8' }}>Registro: {String(usuario.fecha_registro).split('T')[0]}</p>
            </div>
          </div>

          <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
            <h4 style={{ margin: '0 0 15px 0', fontSize: '14px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '800' }}>Suscripción (Billing)</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
              <span style={{ backgroundColor: usuario.plan_suscripcion === 'Premium' ? '#fef3c7' : '#f1f5f9', color: usuario.plan_suscripcion === 'Premium' ? '#d97706' : '#475569', padding: '6px 12px', borderRadius: '8px', fontWeight: '900', fontSize: '14px', border: `1px solid ${usuario.plan_suscripcion === 'Premium' ? '#f59e0b' : '#cbd5e1'}` }}>
                {usuario.plan_suscripcion || 'Gratuito'}
              </span>
              <span style={{ color: '#059669', fontSize: '12px', fontWeight: 'bold' }}>● Activo</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button style={{ background: '#f8fafc', border: '1px solid #cbd5e1', padding: '8px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', color: '#0f172a', cursor: 'pointer' }}>Regalar mes Premium</button>
              <button style={{ background: '#fff1f2', border: '1px solid #fecdd3', padding: '8px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', color: '#e11d48', cursor: 'pointer' }}>Forzar Cancelación</button>
            </div>
          </div>

        </div>

        {/* COLUMNA CENTRAL: RADIOGRAFÍA CONTABLE */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h4 style={{ margin: 0, fontSize: '18px', color: '#0f172a', fontWeight: '900' }}>Radiografía Contable</h4>
              <button onClick={manejarDescargaAdmin} style={{ ...css.btnSecundario, padding: '6px 12px', fontSize: '12px', margin: 0, display: 'flex', alignItems: 'center', gap: '5px' }}>
                {Iconos.Descarga} Exportar CSV
              </button>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
              <div style={{ flex: 1, backgroundColor: '#f8fafc', padding: '15px', borderRadius: '12px', borderLeft: '4px solid #059669' }}>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold' }}>Ingresos</span>
                <div style={{ fontSize: '18px', fontWeight: '900', color: '#059669' }}>${ingresosTotales.toLocaleString()}</div>
              </div>
              <div style={{ flex: 1, backgroundColor: '#f8fafc', padding: '15px', borderRadius: '12px', borderLeft: '4px solid #ef4444' }}>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold' }}>Gastos</span>
                <div style={{ fontSize: '18px', fontWeight: '900', color: '#ef4444' }}>${gastosTotales.toLocaleString()}</div>
              </div>
              <div style={{ flex: 1, backgroundColor: '#f8fafc', padding: '15px', borderRadius: '12px', borderLeft: `4px solid ${balanceNeto >= 0 ? '#3b82f6' : '#f59e0b'}` }}>
                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold' }}>Balance Neto</span>
                <div style={{ fontSize: '18px', fontWeight: '900', color: balanceNeto >= 0 ? '#3b82f6' : '#f59e0b' }}>${balanceNeto.toLocaleString()}</div>
              </div>
            </div>

            {alertas.map(alerta => (
              <div key={alerta.id} style={{ backgroundColor: '#fff1f2', border: '1px solid #fecdd3', padding: '12px 15px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <div style={{ color: '#e11d48' }}>⚠️</div>
                <div style={{ fontSize: '13px', color: '#be123c', fontWeight: '600' }}>{alerta.msj}</div>
              </div>
            ))}

            <h5 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#475569', fontWeight: '800' }}>Últimos Registros (Audit-Log)</h5>
            <div style={{ overflowX: 'auto', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', fontSize: '12px' }}>
                <thead style={{ backgroundColor: '#f8fafc' }}>
                  <tr>
                    <th style={{ padding: '10px', color: '#64748b', borderBottom: '1px solid #e2e8f0' }}>FECHA</th>
                    <th style={{ padding: '10px', color: '#64748b', borderBottom: '1px solid #e2e8f0' }}>CONCEPTO</th>
                    <th style={{ padding: '10px', color: '#64748b', borderBottom: '1px solid #e2e8f0' }}>MONTO</th>
                  </tr>
                </thead>
                <tbody>
                  {movimientosUsuario.length === 0 ? (
                    <tr><td colSpan="3" style={{ textAlign: 'center', padding: '20px', color: '#94a3b8' }}>Sin movimientos registrados.</td></tr>
                  ) : (
                    movimientosUsuario.slice(0, 10).map(m => (
                      <tr key={m.id_movimiento}>
                        <td style={{ padding: '10px', borderBottom: '1px solid #e2e8f0', color: '#475569' }}>{String(m.fecha).split('T')[0]}</td>
                        <td style={{ padding: '10px', borderBottom: '1px solid #e2e8f0', color: '#0f172a', fontWeight: '600' }}>{m.descripcion}</td>
                        <td style={{ padding: '10px', borderBottom: '1px solid #e2e8f0', color: m.tipo_movimiento === 'Ingreso' ? '#059669' : '#ef4444', fontWeight: 'bold' }}>
                          {m.tipo_movimiento === 'Ingreso' ? '+' : '-'}${Number(m.monto).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: SOPORTE Y SUPERPODERES */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
            <h4 style={{ margin: '0 0 15px 0', fontSize: '14px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '800' }}>Soporte y Asesoría</h4>
            <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', padding: '15px', borderRadius: '8px', marginBottom: '15px' }}>
              <span style={{ fontSize: '11px', color: '#2563eb', fontWeight: 'bold', textTransform: 'uppercase' }}>Próxima Cita (Auditoría)</span>
              <div style={{ fontSize: '14px', color: '#1e3a8a', fontWeight: '900', margin: '5px 0' }}>Jueves, 18 de Junio 2026 - 10:00 AM</div>
              <button style={{ ...css.btnPrincipal, width: '100%', margin: '10px 0 0 0', padding: '8px', fontSize: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px' }}>
                {Iconos.Video} Iniciar WebRTC
              </button>
            </div>
          </div>

          <div style={{ backgroundColor: '#fffbeb', borderRadius: '16px', padding: '24px', border: '1px solid #fde68a', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#92400e', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '5px' }}>
              🕵️ Notas Internas
            </h4>
            <p style={{ fontSize: '11px', color: '#b45309', marginBottom: '10px' }}>El usuario no tiene acceso a este bloque.</p>
            <textarea 
              value={notaInterna}
              onChange={(e) => setNotaInterna(e.target.value)}
              style={{ width: '100%', height: '80px', padding: '10px', borderRadius: '8px', border: '1px solid #fcd34d', backgroundColor: '#fff', fontSize: '12px', color: '#0f172a', resize: 'vertical' }}
            />
            <button style={{ background: '#d97706', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }} onClick={() => alert("Nota interna guardada.")}>Guardar Nota</button>
          </div>

          <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
            <h4 style={{ margin: '0 0 15px 0', fontSize: '14px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '800' }}>Superpoderes Admin</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button style={{ background: '#f8fafc', border: '1px solid #cbd5e1', padding: '10px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', color: '#334155', cursor: 'pointer', textAlign: 'left' }}>🔔 Enviar Recordatorio Push</button>
              <button style={{ background: '#f8fafc', border: '1px solid #cbd5e1', padding: '10px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', color: '#334155', cursor: 'pointer', textAlign: 'left' }}>📄 Subir Acuse del SAT (PDF)</button>
              <button style={{ background: '#fff1f2', border: '1px solid #fecdd3', padding: '10px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', color: '#e11d48', cursor: 'pointer', textAlign: 'left', marginTop: '10px' }} onClick={() => alert(`La cuenta de ${usuario.nombre_completo} ha sido bloqueada del sistema.`)}>⛔ Suspender Cuenta</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};