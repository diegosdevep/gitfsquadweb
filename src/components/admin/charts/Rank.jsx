import GroupIcon from '../common/GroupIcon';

function Rank({ filas, vacio = 'Sin datos' }) {
  if (filas.length === 0) return <p className='pl-vacio'>{vacio}</p>;
  return (
    <ol className='rs-ranking'>
      {filas.map((f, i) => (
        <li key={f.id}>
          <span className='rs-pos'>{i + 1}</span>
          {f.foto ?? (
            <span className='ap-emoji ap-emoji-s'>
              <GroupIcon emoji={f.emoji} size={16} />
            </span>
          )}
          <span className='rs-rank-n'>
            {f.nombre}
            {f.sub && <small>{f.sub}</small>}
          </span>
          <b>{f.valor}</b>
        </li>
      ))}
    </ol>
  );
}

export default Rank;
