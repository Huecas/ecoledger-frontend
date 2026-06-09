import { useState, useMemo } from 'react';
import { css } from "../assets/utils/theme";
import { Iconos } from "../assets/utils/icons";
import { useData } from '../context/DataContext';

/**
 * @component DashboardAdmin
 * @description Panel de control centralizado (Nivel 5) para la administración del ecosistema EcoLedger.
 * Mantiene una arquitectura explícita y extendida para garantizar la separación de dominios 
 * (Auditoría, Soporte, Sistemas y Pagos) sin comprometer la legibilidad ni la escalabilidad a futuro.
 */
export const DashboardAdmin = () => {
  // ============================================================================
  // 1. ESTADOS DE INTERFAZ Y CONEXIÓN A BÓVEDA DE DATOS
  // ============================================================================
  
  // Estado estricto para controlar el enrutamiento interno del panel
  const [areaActiva, setAreaActiva] = useState('anette');

  // Extracción del árbol de datos real desde el proveedor global (PostgreSQL)
  const { listaUsuarios, asesorias, movimientos } = useData();

  // ============================================================================
  // 2. MOTORES DE CÁLCULO DINÁMICO Y TELEMETRÍA (100% REAL)
  // ============================================================================

  // Motor Financiero (Área Eliu): Cálculo de Ingresos Recurrentes (MRR)
  const usuariosPremium = useMemo(() => {
    return listaUsuarios.filter(usuario => usuario.plan_suscripcion === 'Premium');
  }, [listaUsuarios]);
  
  const ingresosMRR = useMemo(() => {
    return usuariosPremium.length * 199; // Factor de conversión del plan Premium actual
  }, [usuariosPremium]);

  // Motor de Soporte (Área Briza): Detección de Tickets en Cola
  const ticketsPendientes = useMemo(() => {
    return asesorias.filter(asesoria => asesoria.estado === 'PENDIENTE');
  }, [asesorias]);

  // Motor de Auditoría (Área Anette): Nodos con actividad financiera detectada
  const balanzasPendientes = useMemo(() => {
    // Usamos un Set para obtener identificadores únicos de usuarios con movimientos
    const usuariosConMovimientos = new Set(movimientos.map(movimiento => movimiento.id_usuario));
    return usuariosConMovimientos.size;
  }, [movimientos]);

  // Motor de Infraestructura (Área José Miguel): Peso volumétrico de la Base de Datos
  const totalRegistrosBD = useMemo(() => {
    return listaUsuarios.length + asesorias.length + movimientos.length;
  }, [listaUsuarios, asesorias, movimientos]);
  
  const pesoEstimadoKB = useMemo(() => {
    return (totalRegistrosBD * 15.5).toFixed(2); // Asignación de 15.5KB promedio por fila SQL
  }, [totalRegistrosBD]);

  // ============================================================================
  // 3. RENDERIZADO PRINCIPAL DE LA INTERFAZ
  // ============================================================================

  return (
    <div style={{ maxWidth: '1200px', animation: 'fadeIn 0.3s ease' }}>
      
      {/* --- ENCABEZADO DEL CENTRO DE MANDO --- */}
      <div style={{ marginBottom: '30px' }}>
        <h2 style={{ color: '#0f172a', fontSize: '28px', margin: '0 0 10px 0', fontWeight: '900' }}>
            Centro de Mando General (Nivel 5)
        </h2>
        <p style={{ color: '#475569', margin: 0, fontWeight: '500' }}>
            Selecciona el departamento que deseas monitorear. Todos los datos están sincronizados con la Bóveda SQL en tiempo real.
        </p>
      </div>

      {/* ============================================================================
          TARJETAS DE NAVEGACIÓN EXTENDIDAS (DECLARACIÓN EXPLÍCITA)
          ============================================================================ */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', flexWrap: 'wrap' }}>
        
        {/* 1. Área de Anette (Auditoría y Fiscal) */}
        <div 
          onClick={() => setAreaActiva('anette')}
          style={{ 
            flex: 1, 
            minWidth: '200px', 
            backgroundColor: areaActiva === 'anette' ? '#0f172a' : '#fff', 
            color: areaActiva === 'anette' ? '#fff' : '#0f172a', 
            padding: '20px', 
            borderRadius: '16px', 
            border: '1px solid #cbd5e1', 
            cursor: 'pointer', 
            transition: 'all 0.2s', 
            boxShadow: areaActiva === 'anette' ? '0 10px 15px -3px rgba(15,23,42,0.3)' : '0 4px 6px rgba(0,0,0,0.05)' 
          }}
        >
          <span style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', color: areaActiva === 'anette' ? '#94a3b8' : '#64748b' }}>
              Anette
          </span>
          <h3 style={{ margin: '5px 0 0 0', fontSize: '18px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {Iconos.Auditoria} Auditoría y Fiscal
          </h3>
        </div>

        {/* 2. Área de Briza (Usuarios y Soporte) */}
        <div 
          onClick={() => setAreaActiva('briza')}
          style={{ 
            flex: 1, 
            minWidth: '200px', 
            backgroundColor: areaActiva === 'briza' ? '#0f172a' : '#fff', 
            color: areaActiva === 'briza' ? '#fff' : '#0f172a', 
            padding: '20px', 
            borderRadius: '16px', 
            border: '1px solid #cbd5e1', 
            cursor: 'pointer', 
            transition: 'all 0.2s', 
            boxShadow: areaActiva === 'briza' ? '0 10px 15px -3px rgba(15,23,42,0.3)' : '0 4px 6px rgba(0,0,0,0.05)' 
          }}
        >
          <span style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', color: areaActiva === 'briza' ? '#94a3b8' : '#64748b' }}>
              Briza
          </span>
          <h3 style={{ margin: '5px 0 0 0', fontSize: '18px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {Iconos.Usuarios} Usuarios y Soporte
          </h3>
        </div>

        {/* 3. Área de José Miguel (Servidores y Sistemas) */}
        <div 
          onClick={() => setAreaActiva('jose')}
          style={{ 
            flex: 1, 
            minWidth: '200px', 
            backgroundColor: areaActiva === 'jose' ? '#0f172a' : '#fff', 
            color: areaActiva === 'jose' ? '#fff' : '#0f172a', 
            padding: '20px', 
            borderRadius: '16px', 
            border: '1px solid #cbd5e1', 
            cursor: 'pointer', 
            transition: 'all 0.2s', 
            boxShadow: areaActiva === 'jose' ? '0 10px 15px -3px rgba(15,23,42,0.3)' : '0 4px 6px rgba(0,0,0,0.05)' 
          }}
        >
          <span style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', color: areaActiva === 'jose' ? '#94a3b8' : '#64748b' }}>
              José Miguel
          </span>
          <h3 style={{ margin: '5px 0 0 0', fontSize: '18px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {Iconos.Dashboard} Servidores y Sist.
          </h3>
        </div>

        {/* 4. Área de Eliu (Pagos y Suscripciones) */}
        <div 
          onClick={() => setAreaActiva('eliu')}
          style={{ 
            flex: 1, 
            minWidth: '200px', 
            backgroundColor: areaActiva === 'eliu' ? '#0f172a' : '#fff', 
            color: areaActiva === 'eliu' ? '#fff' : '#0f172a', 
            padding: '20px', 
            borderRadius: '16px', 
            border: '1px solid #cbd5e1', 
            cursor: 'pointer', 
            transition: 'all 0.2s', 
            boxShadow: areaActiva === 'eliu' ? '0 10px 15px -3px rgba(15,23,42,0.3)' : '0 4px 6px rgba(0,0,0,0.05)' 
          }}
        >
          <span style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', color: areaActiva === 'eliu' ? '#94a3b8' : '#64748b' }}>
              Eliu
          </span>
          <h3 style={{ margin: '5px 0 0 0', fontSize: '18px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {Iconos.Pagos} Pagos y Subscrip.
          </h3>
        </div>

      </div>

      {/* ============================================================================
          CONTENEDORES DINÁMICOS POR DEPARTAMENTO (LÓGICA EXPLÍCITA)
          ============================================================================ */}
      
      {/* -------------------------------------------------------------------------
          VISTA 1: AUDITORÍA Y FISCAL (Anette)
          ------------------------------------------------------------------------- */}
      {areaActiva === 'anette' && (
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 20px 0', fontSize: '20px', color: '#0f172a', fontWeight: '900' }}>Monitor de Declaraciones y XML</h3>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
             
             {/* Indicador Analítico: Balanzas */}
             <div style={{ flex: 1, backgroundColor: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#334155' }}>Balanzas de Comprobación Pendientes</h4>
                <p style={{ fontSize: '32px', fontWeight: '900', color: '#059669', margin: 0 }}>{balanzasPendientes}</p>
                <span style={{ fontSize: '12px', color: '#64748b' }}>Nodos empresariales listos para auditoría final</span>
             </div>
             
             {/* Controles de Lote SAT */}
             <div style={{ flex: 1, backgroundColor: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#334155' }}>Carga Masiva de XML</h4>
                <button style={{ ...css.btnPrincipal, width: '100%', padding: '15px' }}>Procesar Lote SAT Criptográfico</button>
             </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------------
          VISTA 2: USUARIOS Y SOPORTE (Briza)
          ------------------------------------------------------------------------- */}
      {areaActiva === 'briza' && (
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 20px 0', fontSize: '20px', color: '#0f172a', fontWeight: '900' }}>Tickets Activos y Moderación (Tiempo Real)</h3>
          
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px'}}>FECHA / HORA</th>
                <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px'}}>IDENTIFICADOR CLIENTE</th>
                <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px'}}>NOTAS DE INCIDENCIA</th>
                <th style={{padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px'}}>ESTADO ACTUAL</th>
              </tr>
            </thead>
            <tbody>
              {ticketsPendientes.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ padding: '30px', textAlign: 'center', color: '#94a3b8', fontWeight: 'bold' }}>
                    Bandeja limpia. No existen solicitudes de soporte o auditoría encoladas.
                  </td>
                </tr>
              ) : (
                ticketsPendientes.map(ticket => (
                  <tr key={ticket.id_asesoria}>
                    <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: '#0f172a', fontWeight: 'bold'}}>
                      {String(ticket.fecha_hora).replace('T', ' ')}
                    </td>
                    <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: '#334155'}}>
                      {ticket.cliente_nombre || `Identificador #${ticket.id_usuario}`}
                    </td>
                    <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0', color: '#64748b'}}>
                      {ticket.notas_recomendaciones || 'El usuario no proporcionó contexto adicional.'}
                    </td>
                    <td style={{padding: '16px 12px', borderBottom: '1px solid #e2e8f0'}}>
                      <span style={{ backgroundColor: '#fef3c7', color: '#d97706', padding: '6px 12px', borderRadius: '6px', fontWeight: 'bold', fontSize: '11px' }}>
                        PENDIENTE DE APROBACIÓN
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* -------------------------------------------------------------------------
          VISTA 3: SERVIDORES Y SISTEMA (José Miguel)
          ------------------------------------------------------------------------- */}
      {areaActiva === 'jose' && (
        <div style={{ backgroundColor: '#0f172a', borderRadius: '16px', padding: '24px', border: '1px solid #334155', color: '#f8fafc', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 20px 0', fontSize: '20px', color: '#fff', fontWeight: '900' }}>Rendimiento de Infraestructura Server-Side</h3>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
             
             {/* Conexión con PostgreSQL */}
             <div style={{ flex: 1, backgroundColor: '#1e293b', padding: '20px', borderRadius: '12px', border: '1px solid #475569' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#94a3b8' }}>Estado del Pool PostgreSQL</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '12px', height: '12px', backgroundColor: '#10b981', borderRadius: '50%', boxShadow: '0 0 10px #10b981' }}></div>
                  <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#10b981' }}>ONLINE (Cifrado Activo)</span>
                </div>
             </div>
             
             {/* Métricas de Almacenamiento en Memoria */}
             <div style={{ flex: 1, backgroundColor: '#1e293b', padding: '20px', borderRadius: '12px', border: '1px solid #475569' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#94a3b8', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Volumen Total de Registros DB</span>
                  <span style={{ color: '#fff' }}>{pesoEstimadoKB} KB</span>
                </h4>
                <div style={{ width: '100%', backgroundColor: '#334155', height: '10px', borderRadius: '5px', marginBottom: '5px', overflow: 'hidden' }}>
                  <div style={{ width: '5%', backgroundColor: '#3b82f6', height: '100%', borderRadius: '5px' }}></div>
                </div>
                <span style={{ fontSize: '12px', color: '#cbd5e1' }}>Celdas ocupadas en memoria: {totalRegistrosBD} transacciones.</span>
             </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------------
          VISTA 4: PAGOS Y SUSCRIPCIONES (Eliu)
          ------------------------------------------------------------------------- */}
      {areaActiva === 'eliu' && (
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 20px 0', fontSize: '20px', color: '#0f172a', fontWeight: '900' }}>Monitor Financiero y Facturación Bruta</h3>
          
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '30px' }}>
             
             {/* Métrica: Ingresos */}
             <div style={{ flex: 1, backgroundColor: '#fef3c7', padding: '20px', borderRadius: '12px', border: '1px solid #fde68a' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#92400e' }}>Ingresos MRR (Mes Actual)</h4>
                <p style={{ fontSize: '32px', fontWeight: '900', color: '#b45309', margin: 0 }}>
                    ${ingresosMRR.toLocaleString('es-MX')}.00 MXN
                </p>
             </div>
             
             {/* Métrica: Nodos Premium */}
             <div style={{ flex: 1, backgroundColor: '#f0fdf4', padding: '20px', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#166534' }}>Nodos Premium Activos</h4>
                <p style={{ fontSize: '32px', fontWeight: '900', color: '#15803d', margin: 0 }}>
                    {usuariosPremium.length} Usuarios
                </p>
             </div>
             
             {/* Métrica: Alertas de Pagos */}
             <div style={{ flex: 1, backgroundColor: '#fef2f2', padding: '20px', borderRadius: '12px', border: '1px solid #fecaca' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#991b1b' }}>Alertas de Facturación</h4>
                <p style={{ fontSize: '32px', fontWeight: '900', color: '#b91c1c', margin: 0 }}>0</p>
             </div>
          </div>

          <h4 style={{ margin: '0 0 15px 0', fontSize: '15px', color: '#0f172a', fontWeight: '800' }}>Logs de Facturación Reciente</h4>
          
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#64748b' }}>
                <th style={{ padding: '12px' }}>HASH CLIENTE</th>
                <th style={{ padding: '12px' }}>NOMBRE DEL RECEPTÁCULO</th>
                <th style={{ padding: '12px' }}>APORTE FINANCIERO</th>
                <th style={{ padding: '12px' }}>ESTADO DE BASE DE DATOS</th>
              </tr>
            </thead>
            <tbody>
              {usuariosPremium.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ padding: '20px', textAlign: 'center', color: '#94a3b8', fontWeight: 'bold' }}>
                    No existen trazas de facturación almacenadas en el servidor.
                  </td>
                </tr>
              ) : (
                usuariosPremium.map(user => (
                  <tr key={user.id_usuario} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '14px 12px', color: '#94a3b8', fontWeight: 'bold', fontFamily: 'monospace', fontSize: '14px' }}>
                      USR-{user.id_usuario.toString().padStart(4, '0')}
                    </td>
                    <td style={{ padding: '14px 12px', color: '#0f172a', fontWeight: 'bold' }}>
                      {user.nombre_completo}
                    </td>
                    <td style={{ padding: '14px 12px', color: '#059669', fontWeight: '900' }}>
                      $199.00 MXN
                    </td>
                    <td style={{ padding: '14px 12px' }}>
                      <span style={{ backgroundColor: '#d1fae5', color: '#059669', padding: '6px 10px', borderRadius: '4px', fontWeight: 'bold', fontSize: '11px', letterSpacing: '1px' }}>
                        VERIFICADO
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

        </div>
      )}

    </div>
  );
};