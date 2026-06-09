import { css } from '../../assets/utils/theme';
import { Iconos } from '../../assets/utils/icons';

export const SalasAsesoria = ({
  tabAsesoria, setTabAsesoria, usuarioReal, hoyStr, formAsesoria, setFormAsesoria,
  manejarCambioDeFecha, agendarAsesoriaBD, asesorias,
  chatMensajes, chatEndRef, nuevoMensaje, setNuevoMensaje, enviarMensajeChatReal,
  videoRemotoRef, hayVideoRemoto, videoWebcamLocalRef, camaraActivada,
  microfonoActivado, toggleMicrofono, toggleCamara,
  llamadaEstado, contestarLlamada, rechazarLlamada, realizarLlamadaInmediata, toggleCompartirPantalla
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
       <div style={{ display: 'flex', gap: '15px', marginBottom: '25px', borderBottom: '2px solid #cbd5e1', paddingBottom: '15px', flexWrap: 'wrap' }}>
          <button style={{ backgroundColor: tabAsesoria === 'calendario' ? '#059669' : '#fff', color: tabAsesoria === 'calendario' ? '#fff' : '#334155', border: tabAsesoria === 'calendario' ? 'none' : '1px solid #cbd5e1', padding: '10px 20px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', boxShadow: tabAsesoria === 'calendario' ? '0 4px 6px rgba(5,150,105,0.2)' : '0 2px 4px rgba(0,0,0,0.05)', transition: 'all 0.2s' }} onClick={() => setTabAsesoria('calendario')}>📅 {usuarioReal?.rol === 'admin' ? 'Ver Cola de Citas' : 'Agendar Citas Remotas'}</button>
          <button style={{ backgroundColor: tabAsesoria === 'chat' ? '#059669' : '#fff', color: tabAsesoria === 'chat' ? '#fff' : '#334155', border: tabAsesoria === 'chat' ? 'none' : '1px solid #cbd5e1', padding: '10px 20px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: tabAsesoria === 'chat' ? '0 4px 6px rgba(5,150,105,0.2)' : '0 2px 4px rgba(0,0,0,0.05)', transition: 'all 0.2s' }} onClick={() => setTabAsesoria('chat')}>{Iconos.Chat} Conexión Chat en Vivo</button>
          <button style={{ backgroundColor: tabAsesoria === 'videollamada' ? '#2563eb' : '#fff', color: tabAsesoria === 'videollamada' ? '#fff' : '#334155', border: tabAsesoria === 'videollamada' ? 'none' : '1px solid #cbd5e1', padding: '10px 20px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: tabAsesoria === 'videollamada' ? '0 4px 6px rgba(37,99,235,0.2)' : '0 2px 4px rgba(0,0,0,0.05)', transition: 'all 0.2s' }} onClick={() => setTabAsesoria('videollamada')}>{Iconos.Video} Inicializar Sala WebRTC</button>
       </div>

       {tabAsesoria === 'calendario' && (
          <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
            {usuarioReal?.rol !== 'admin' && (
              <div style={{ flex: 1, minWidth: '320px', backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <h3 style={{ margin: '0 0 25px 0', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '800' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  Agendar Videollamada Técnica
                </h3>
                <label style={css.labelAuth}>Fecha de revisión (Ventana L-V)</label>
                <input type="date" style={css.inputAuth} min={hoyStr} value={formAsesoria.fecha} onChange={(e) => manejarCambioDeFecha(e, (valorDeFecha) => setFormAsesoria({ ...formAsesoria, fecha: valorDeFecha }))} />
                <label style={css.labelAuth}>Bloque Horario Específico</label>
                <input type="time" style={css.inputAuth} value={formAsesoria.hora} onChange={e => setFormAsesoria({ ...formAsesoria, hora: e.target.value })} />
                <label style={css.labelAuth}>Parámetros y Dudas a Evaluar</label>
                <textarea placeholder="Ej. Necesito revisión de las facturas de material publicitario..." style={{ ...css.inputAuth, height: '100px', resize: 'none' }} value={formAsesoria.notas} onChange={e => setFormAsesoria({ ...formAsesoria, notas: e.target.value })} />
                <button style={{ ...css.btnPrincipal, width: '100%' }} onClick={agendarAsesoriaBD}>Añadir Tarea al Cronograma</button>
              </div>
            )}

            <div style={{ flex: 2, minWidth: '400px', backgroundColor: '#fff', borderRadius: '16px', padding: '30px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <h3 style={{ margin: '0 0 25px 0', color: '#0f172a', fontWeight: '800' }}>Pila del Sistema de Citas</h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '400px' }}>
                  <thead>
                    <tr>
                      <th style={{ padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800' }}>TIMESTAMP AGENDADO</th>
                      <th style={{ padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800' }}>STATUS DEL NODO</th>
                      <th style={{ padding: '12px', borderBottom: '2px solid #cbd5e1', color: '#334155', fontSize: '13px', fontWeight: '800' }}>ACCIÓN EJECUTABLE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {asesorias.map(a => (
                      <tr key={a.id_asesoria} style={{ transition: 'background-color 0.2s', ':hover': { backgroundColor: '#f8fafc' } }}>
                        <td style={{ padding: '16px 12px', borderBottom: '1px solid #e2e8f0', fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>
                          {String(a.fecha_hora).replace('T', ' a las ')}
                        </td>
                        <td style={{ padding: '16px 12px', borderBottom: '1px solid #e2e8f0' }}>
                          <span style={{ 
                            backgroundColor: a.estado === 'ACEPTADA' ? '#d1fae5' : a.estado === 'RECHAZADA' ? '#fee2e2' : a.estado === 'POSPUESTA' ? '#fef3c7' : '#f1f5f9', 
                            color: a.estado === 'ACEPTADA' ? '#065f46' : a.estado === 'RECHAZADA' ? '#991b1b' : a.estado === 'POSPUESTA' ? '#92400e' : '#475569', 
                            padding: '6px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', 
                            border: `1px solid ${a.estado === 'ACEPTADA' ? '#059669' : a.estado === 'RECHAZADA' ? '#ef4444' : a.estado === 'POSPUESTA' ? '#f59e0b' : '#94a3b8'}`
                          }}>
                            {a.estado || 'PENDIENTE'}
                          </span>
                        </td>
                        <td style={{ padding: '16px 12px', borderBottom: '1px solid #e2e8f0', display: 'flex', gap: '10px' }}>
                          <button style={{ backgroundColor: '#2563eb', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px', boxShadow: '0 2px 4px rgba(37,99,235,0.3)', opacity: a.estado === 'ACEPTADA' ? 1 : 0.5, transition: 'all 0.2s' }} disabled={a.estado !== 'ACEPTADA'} onClick={() => setTabAsesoria('videollamada')}>
                            {Iconos.Video} Entrar a Sala WebRTC
                          </button>
                        </td>
                      </tr>
                    ))}
                    {asesorias.length === 0 && (
                      <tr><td colSpan="3" style={{ textAlign: 'center', padding: '40px', color: '#64748b', fontWeight: '600' }}>No hay conexiones calendarizadas pendientes.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
       )}

       {tabAsesoria === 'chat' && (
          <div style={{ flex: 1, backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #cbd5e1', display: 'flex', flexDirection: 'column', minHeight: '600px', height: '100%', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
             <div style={{ padding: '20px', backgroundColor: '#0f172a', color: '#fff', display: 'flex', alignItems: 'center', gap: '15px', borderBottom: '2px solid #334155' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>{Iconos.Chat}</div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '800' }}>
                    Interfaz conectada con: {usuarioReal?.rol === 'admin' ? 'Cliente Emprendedor de Nodo 1' : 'Auditor Asignado EcoLedger'}
                  </h4>
                  <span style={{ fontSize: '12px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold', marginTop: '4px' }}>● Canal Privado Encriptado AES-256 (Sockets.io Activo)</span>
                </div>
             </div>
             
             <div style={{ flex: 1, padding: '20px', overflowY: 'auto', backgroundColor: '#f1f5f9', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {chatMensajes.map((msg) => {
                  const esMio = (usuarioReal?.rol === 'admin' && msg.emisor === 'admin') || (usuarioReal?.rol !== 'admin' && msg.emisor === 'cliente');
                  return (
                    <div key={msg.id} style={{ alignSelf: esMio ? 'flex-end' : 'flex-start', maxWidth: '75%', display: 'flex', flexDirection: 'column' }}>
                       <span style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px', display: 'block', textAlign: esMio ? 'right' : 'left', fontWeight: 'bold' }}>{msg.nombre}</span>
                       <div style={{ backgroundColor: esMio ? '#059669' : '#fff', color: esMio ? '#fff' : '#0f172a', padding: '14px 18px', borderRadius: '16px', border: esMio ? 'none' : '1px solid #cbd5e1', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', lineHeight: '1.5', fontWeight: '500' }}>
                          {msg.texto}
                       </div>
                       
                       {/* Renderizado condicional de Estado de Red */}
                       <span style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px', display: 'flex', justifyContent: esMio ? 'flex-end' : 'flex-start', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}>
                         {String(msg.hora || msg.fecha_hora).split('T')[1]?.substring(0,5) || 'Ahora'}
                         
                         {esMio && (
                           msg.estado === 'enviando' ? <span style={{color: '#cbd5e1'}}>{Iconos.Check}</span> :
                           msg.estado === 'entregado' ? <span style={{color: '#94a3b8'}}>{Iconos.CheckDoble}</span> :
                           msg.estado === 'leido' ? <span style={{color: '#059669'}}>{Iconos.CheckDoble}</span> :
                           msg.estado === 'error' ? <span style={{color: '#ef4444'}}>⚠️ Falla</span> :
                           <span style={{color: '#059669'}}>{Iconos.CheckDoble}</span> // Fallback si es histórico
                         )}
                       </span>
                    </div>
                  );
                })}
                <div ref={chatEndRef} />
             </div>
             
             <div style={{ padding: '20px', borderTop: '1px solid #cbd5e1', backgroundColor: '#fff', display: 'flex', gap: '10px' }}>
                <input type="text" placeholder="Escribe tu sentencia segura aquí..." style={{ flex: 1, padding: '14px 20px', borderRadius: '25px', border: '1px solid #94a3b8', outline: 'none', fontSize: '15px', backgroundColor: '#f8fafc', color: '#0f172a' }} value={nuevoMensaje} onChange={e => setNuevoMensaje(e.target.value)} onKeyDown={e => e.key === 'Enter' && enviarMensajeChatReal()} />
                <button style={{ backgroundColor: '#059669', color: '#fff', border: 'none', borderRadius: '50%', width: '50px', height: '50px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(5,150,105,0.3)', transition: 'transform 0.1s', ':active': { transform: 'scale(0.95)' } }} onClick={enviarMensajeChatReal}>
                   {Iconos.Play}
                </button>
             </div>
          </div>
       )}

       {tabAsesoria === 'videollamada' && (
          <div style={{ flex: 1, backgroundColor: '#0f172a', borderRadius: '16px', minHeight: '600px', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
             
             {/* UI de Llamada Entrante */}
             {llamadaEstado === 'INCOMING' && (
                 <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 100, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                     <h2 style={{color: '#fff'}}>Llamada Entrante del Administrador</h2>
                     <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                         <button onClick={contestarLlamada} style={{ backgroundColor: '#059669', color: '#fff', padding: '15px 30px', border: 'none', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer' }}>Contestar</button>
                         <button onClick={rechazarLlamada} style={{ backgroundColor: '#ef4444', color: '#fff', padding: '15px 30px', border: 'none', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer' }}>Rechazar</button>
                     </div>
                 </div>
             )}

             {/* UI para iniciar llamada si está inactivo */}
             {llamadaEstado === 'IDLE' && (
                 <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 50, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                     <button onClick={() => realizarLlamadaInmediata(1)} style={{ backgroundColor: '#2563eb', color: '#fff', padding: '15px 30px', border: 'none', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer', fontSize: '18px' }}>Iniciar Llamada al Auditor</button>
                 </div>
             )}

             <div style={{ flex: 1, width: '100%', height: '100%', backgroundColor: '#000', position: 'relative' }}>
                <video ref={videoRemotoRef} autoPlay playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                
                {/* UI de Llamando */}
                {llamadaEstado === 'CALLING' && !hayVideoRemoto && (
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', color: '#fff' }}>
                    <div style={{ width: '100px', height: '100px', borderRadius: '50%', backgroundColor: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', margin: '0 auto 20px auto', border: '2px solid #334155', animation: 'pulse 2s infinite' }}>{Iconos.Video}</div>
                    <h2 style={{ margin: '0 0 10px 0', fontWeight: '800' }}>Llamando... Esperando conexión</h2>
                  </div>
                )}
                
                <div style={{ position: 'absolute', top: '20px', left: '20px', backgroundColor: 'rgba(15, 23, 42, 0.7)', padding: '10px 15px', borderRadius: '8px', color: '#fff', fontSize: '12px', fontWeight: 'bold', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  Red P2P Activa: Latencia ~45ms | ICE: Connected
                </div>
             </div>
             
             <div style={{ position: 'absolute', bottom: '100px', right: '30px', width: '220px', height: '150px', backgroundColor: '#1e293b', borderRadius: '12px', border: '3px solid #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontWeight: 'bold', boxShadow: '0 10px 15px rgba(0,0,0,0.5)', overflow: 'hidden' }}>
                <video ref={videoWebcamLocalRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)', filter: !camaraActivada ? 'blur(10px) brightness(0.2)' : 'none' }} />
                {!camaraActivada && <div style={{ position: 'absolute', color: '#fff' }}>Cámara Desactivada</div>}
             </div>
             
             {/* Controles WebRTC visibles solo cuando está llamando o conectado */}
             {(llamadaEstado === 'CONNECTED' || llamadaEstado === 'CALLING') && (
                 <div style={{ position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '20px', backgroundColor: 'rgba(15,23,42,0.85)', padding: '15px 30px', borderRadius: '30px', backdropFilter: 'blur(10px)', border: '1px solid #334155', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}>
                    <button style={{ width: '50px', height: '50px', borderRadius: '50%', border: 'none', backgroundColor: microfonoActivado ? '#475569' : '#ef4444', color: '#fff', cursor: 'pointer', fontSize: '20px', transition: 'all 0.2s', display: 'flex', justifyContent: 'center', alignItems: 'center' }} onClick={toggleMicrofono} title={microfonoActivado ? "Desactivar Micrófono" : "Activar Micrófono"}>
                       {microfonoActivado ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg> : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>}
                    </button>
                    <button style={{ width: '50px', height: '50px', borderRadius: '50%', border: 'none', backgroundColor: camaraActivada ? '#475569' : '#ef4444', color: '#fff', cursor: 'pointer', fontSize: '20px', transition: 'all 0.2s', display: 'flex', justifyContent: 'center', alignItems: 'center' }} onClick={toggleCamara} title={camaraActivada ? "Desactivar Cámara" : "Activar Cámara"}>
                       {camaraActivada ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg> : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2m5.66 0H14a2 2 0 0 1 2 2v3.34l1 1L23 7v10"/><line x1="1" y1="1" x2="23" y2="23"/></svg>}
                    </button>
                    <button style={{ width: '50px', height: '50px', borderRadius: '50%', border: 'none', backgroundColor: '#2563eb', color: '#fff', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', transition: 'all 0.2s' }} onClick={toggleCompartirPantalla} title="Compartir Pantalla">
                      🖥️
                    </button>
                    <button style={{ width: '50px', height: '50px', borderRadius: '50%', border: 'none', backgroundColor: '#ef4444', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(239, 68, 68, 0.4)', transition: 'transform 0.2s', ':hover': { transform: 'scale(1.1)' } }} onClick={rechazarLlamada} title="Colgar">
                       📞
                    </button>
                 </div>
             )}
          </div>
       )}
    </div>
  );
};