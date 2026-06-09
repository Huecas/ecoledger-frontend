

export const GraficaBarras = ({ datos, titulo }) => {
  const maxMonto = Math.max(...datos.map(d => d.ingresos), ...datos.map(d => d.gastos), 1000);
  
  return (
    <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '16px', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginTop: '20px' }}>
      <h3 style={{ margin: '0 0 20px 0', color: '#0f172a', fontWeight: '800' }}>{titulo}</h3>
      <div style={{ display: 'flex', alignItems: 'flex-end', height: '200px', gap: '15px', paddingBottom: '10px', borderBottom: '2px solid #e2e8f0' }}>
        {datos.map((d, i) => {
          const altoIngreso = (d.ingresos / maxMonto) * 100;
          const altoGasto = (d.gastos / maxMonto) * 100;
          return (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
              <div style={{ display: 'flex', gap: '4px', height: '100%', alignItems: 'flex-end', width: '100%', justifyContent: 'center' }}>
                <div title={`Ingresos: $${d.ingresos}`} style={{ width: '40%', height: `${altoIngreso}%`, backgroundColor: '#059669', borderRadius: '4px 4px 0 0', transition: 'height 0.5s' }}></div>
                <div title={`Gastos: $${d.gastos}`} style={{ width: '40%', height: `${altoGasto}%`, backgroundColor: '#ef4444', borderRadius: '4px 4px 0 0', transition: 'height 0.5s' }}></div>
              </div>
              <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 'bold' }}>{d.mes}</span>
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '15px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><div style={{ width: '12px', height: '12px', backgroundColor: '#059669', borderRadius: '2px' }}></div><span style={{ fontSize: '12px', color: '#475569', fontWeight: 'bold' }}>Ingresos Operativos</span></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><div style={{ width: '12px', height: '12px', backgroundColor: '#ef4444', borderRadius: '2px' }}></div><span style={{ fontSize: '12px', color: '#475569', fontWeight: 'bold' }}>Flujo de Salida</span></div>
      </div>
    </div>
  );
};