import { useState } from 'react';
import { shortDay } from '../format';

function SignupsArea({ serie }) {
  const [hover, setHover] = useState(null);
  const W = 640;
  const H = 340;
  const pl = 30;
  const pr = 10;
  const pt = 14;
  const pb = 28;
  const n = serie.length;
  const tope = Math.max(2, ...serie.map(([, v]) => v));
  const paso = (W - pl - pr) / (n - 1);
  const x = (i) => pl + i * paso;
  const y = (v) => H - pb - (v / tope) * (H - pt - pb);
  const linea = serie
    .map(
      ([, v], i) =>
        `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`,
    )
    .join(' ');
  const area = `${linea} L${x(n - 1)},${H - pb} L${x(0)},${H - pb} Z`;
  const guias = [0, Math.round(tope / 2), tope];
  const ticks = [0, 7, 14, 21, 29];
  const mover = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    setHover(Math.max(0, Math.min(n - 1, Math.round((px - pl) / paso))));
  };

  return (
    <div className='rs-area'>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role='img'
        aria-label='Altas por día'
        onMouseMove={mover}
        onMouseLeave={() => setHover(null)}>
        <defs>
          <linearGradient id='rs-grad' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0%' stopColor='#ff6a1a' stopOpacity='.28' />
            <stop offset='100%' stopColor='#ff6a1a' stopOpacity='0' />
          </linearGradient>
        </defs>
        {guias.map((g) => (
          <g key={g}>
            <line x1={pl} x2={W - pr} y1={y(g)} y2={y(g)} className='rs-guia' />
            <text x={pl - 8} y={y(g) + 4} textAnchor='end' className='rs-eje'>
              {g}
            </text>
          </g>
        ))}
        {ticks.map((i) => (
          <text
            key={i}
            x={x(i)}
            y={H - 8}
            textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}
            className='rs-eje'>
            {shortDay(serie[i][0])}
          </text>
        ))}
        <path d={area} fill='url(#rs-grad)' />
        <path d={linea} className='rs-linea' />
        {hover !== null && (
          <g>
            <line
              x1={x(hover)}
              x2={x(hover)}
              y1={pt}
              y2={H - pb}
              className='rs-cursor'
            />
            <circle
              cx={x(hover)}
              cy={y(serie[hover][1])}
              r='5'
              className='rs-punto'
            />
          </g>
        )}
      </svg>
      {hover !== null && (
        <div className='rs-tip' style={{ left: `${(x(hover) / W) * 100}%` }}>
          <b>{serie[hover][1]}</b> {serie[hover][1] === 1 ? 'alta' : 'altas'}
          <small>{shortDay(serie[hover][0])}</small>
        </div>
      )}
    </div>
  );
}

export default SignupsArea;
