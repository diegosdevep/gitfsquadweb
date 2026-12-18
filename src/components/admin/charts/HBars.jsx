function HBars({ filas, vacio = 'Sin datos' }) {
  const max = Math.max(1, ...filas.map((f) => f.valor));
  if (filas.length === 0) return <p className='pl-vacio'>{vacio}</p>;
  return (
    <div className='rs-barras'>
      {filas.map((f) => (
        <div key={f.label} className='rs-barra'>
          <span>{f.label}</span>
          <div>
            <i
              style={{
                width: `${(f.valor / max) * 100}%`,
                background: f.color ?? '#26262d',
              }}
            />
          </div>
          <b>{f.valor}</b>
        </div>
      ))}
    </div>
  );
}

export default HBars;
