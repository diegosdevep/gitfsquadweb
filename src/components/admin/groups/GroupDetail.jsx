import { useMemo } from 'react';
import { capitalize, formatDate } from '../format';
import GroupIcon from '../common/GroupIcon';
import Photo from '../common/Photo';
import ItemRow from '../common/ItemRow';
import Modal from '../common/Modal';

function GroupDetail({ g, data, onClose }) {
  const groupName = useMemo(
    () => new Map(data.groups.map((x) => [x.id, x.name])),
    [data.groups],
  );
  const items = data.items.filter((i) => i.groupIds.includes(g.id));

  return (
    <Modal
      titulo={g.name}
      sub={`Creado por ${capitalize(g.ownerName)}`}
      icono={
        <span className='ap-emoji'>
          <GroupIcon emoji={g.emoji} />
        </span>
      }
      onClose={onClose}>
      <dl className='ap-datos'>
        <div>
          <dt>Creado</dt>
          <dd className='fec'>{formatDate(g.createdAt)}</dd>
        </div>
        <div>
          <dt>Código</dt>
          <dd className='cod'>{g.inviteCode}</dd>
        </div>
        <div>
          <dt>Ítems</dt>
          <dd>{items.length}</dd>
        </div>
        <div>
          <dt>Miembros</dt>
          <dd>{g.members.length}</dd>
        </div>
      </dl>

      <h4>Miembros</h4>
      <ul className='ap-miembros'>
        {g.members.map((m) => (
          <li key={m.id}>
            <Photo m={m} />
            <span>{capitalize(m.name)}</span>
            {m.id === g.ownerId && <em>Dueño</em>}
          </li>
        ))}
      </ul>

      <h4>Ítems</h4>
      {items.length === 0 ? (
        <p className='pl-vacio'>Este grupo todavía no tiene ítems.</p>
      ) : (
        <ul className='ap-filas ap-filas-modal'>
          {items.map((i) => (
            <ItemRow key={i.id} i={i} groupName={groupName} />
          ))}
        </ul>
      )}
    </Modal>
  );
}

export default GroupDetail;
