import { Gift } from 'lucide-react';
import { PRIORITY } from '../constants';
import { shorten, money } from '../format';

function ItemRow({ i, groupName }) {
  const detalle = [
    PRIORITY[i.priority] ?? i.priority,
    ...i.groupIds.map((g) => groupName.get(g) ?? 'Grupo borrado'),
    i.isArchived ? 'Archivado' : null,
  ].filter(Boolean);
  const nombre = i.link ? (
    <a href={i.link} target='_blank' rel='noreferrer noopener' title={i.name}>
      {shorten(i.name)}
    </a>
  ) : (
    <span title={i.name}>{shorten(i.name)}</span>
  );
  return (
    <li>
      {i.imageURL ? (
        <img
          src={i.imageURL}
          alt=''
          loading='lazy'
          referrerPolicy='no-referrer'
        />
      ) : (
        <span className='ap-sinfoto'>
          <Gift size={20} />
        </span>
      )}
      <div className='ap-texto'>
        {nombre}
        <small>{detalle.join(' · ')}</small>
      </div>
      <span className='ap-precio'>{money(i.price, i.currency)}</span>
    </li>
  );
}

export default ItemRow;
