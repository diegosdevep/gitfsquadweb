import { percent } from '../format';

function Donut({ partes, centro, etiqueta }) {
  const total = partes.reduce((t, p) => t + p.valor, 0);
  const r = 54;
  const c = 2 * Math.PI * r;
  let acum = 0;
  return (
    <div className='rs-dona'>
      <div className='rs-dona-graf'>
        <svg viewBox='0 0 140 140' role='img' aria-label={etiqueta}>
          <circle cx='70' cy='70' r={r} className='rs-anillo' />
          {total > 0 &&
            partes.map((p) => {
              const largo = (p.valor / total) * c;
              const el = (
                <circle
                  key={p.label}
                  cx='70'
                  cy='70'
                  r={r}
                  className='rs-seg'
                  stroke={p.color}
                  strokeDasharray={`${Math.max(0, largo - 2)} ${c}`}
                  strokeDashoffset={-acum}
                />
              );
              acum += largo;
              return el;
            })}
        </svg>
        <div className='rs-dona-centro'>
          <b>{centro}</b>
          <small>{etiqueta}</small>
        </div>
      </div>
      <ul className='rs-leyenda'>
        {partes.map((p) => (
          <li key={p.label}>
            <i style={{ background: p.color }} />
            <span>{p.label}</span>
            <b>{p.valor}</b>
            <small>{percent(p.valor, total)}%</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Donut;
