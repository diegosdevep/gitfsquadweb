import { useCallback, useMemo, useState } from 'react';
import { Gift, Users } from 'lucide-react';
import { capitalize, formatDate } from '../format';
import GroupIcon from '../common/GroupIcon';
import GroupDetail from './GroupDetail';

const GROUP_ORDER = {
  recientes: (a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0),
  items: (a, b) => b.itemCount - a.itemCount,
  miembros: (a, b) => b.members.length - a.members.length,
  nombre: (a, b) => a.name.localeCompare(b.name),
};

function Groups({ data, q }) {
  const [vista, setVista] = useState('conitems');
  const [orden, setOrden] = useState('recientes');
  const [dueno, setDueno] = useState('');
  const [sel, setSel] = useState(null);
  const cerrar = useCallback(() => setSel(null), []);
  const duenos = useMemo(
    () => [
      ...new Map(data.groups.map((g) => [g.ownerId, g.ownerName])).entries(),
    ],
    [data.groups],
  );
  const cumple = (g, v) =>
    v === 'todos' || (v === 'conitems' ? g.itemCount > 0 : g.itemCount === 0);
  const grupos = data.groups
    .filter((g) =>
      `${g.name} ${g.ownerName} ${g.inviteCode}`.toLowerCase().includes(q),
    )
    .filter((g) => cumple(g, vista))
    .filter((g) => !dueno || g.ownerId === dueno)
    .sort(
      (a, b) =>
        Number(b.itemCount > 0) - Number(a.itemCount > 0) ||
        GROUP_ORDER[orden](a, b),
    );
  const total = (v) => data.groups.filter((g) => cumple(g, v)).length;

  return (
    <>
      <div className='ap-barra'>
        <div className='ap-segmentos' role='tablist'>
          {[
            ['conitems', 'Con ítems'],
            ['vacios', 'Vacíos'],
            ['todos', 'Todos'],
          ].map(([k, n]) => (
            <button
              type='button'
              key={k}
              className={vista === k ? 'on' : ''}
              onClick={() => setVista(k)}>
              {n}
              <small>{total(k)}</small>
            </button>
          ))}
        </div>
        <select
          className='ap-select'
          value={dueno}
          onChange={(e) => setDueno(e.target.value)}
          aria-label='Dueño'>
          <option value=''>Todos los dueños</option>
          {duenos.map(([id, n]) => (
            <option key={id} value={id}>
              {capitalize(n)}
            </option>
          ))}
        </select>
        <select
          className='ap-select'
          value={orden}
          onChange={(e) => setOrden(e.target.value)}
          aria-label='Ordenar'>
          <option value='recientes'>Más recientes</option>
          <option value='items'>Más ítems</option>
          <option value='miembros'>Más miembros</option>
          <option value='nombre'>Nombre</option>
        </select>
      </div>
      <div className='ap-grupos'>
        {grupos.map((g) => (
          <article
            className='ap-gcard'
            key={g.id}
            role='button'
            tabIndex={0}
            onClick={() => setSel(g.id)}
            onKeyDown={(e) => e.key === 'Enter' && setSel(g.id)}>
            <header>
              <span className='ap-emoji'>
                <GroupIcon emoji={g.emoji} />
              </span>
              <div>
                <h3>{g.name}</h3>
                <small>{capitalize(g.ownerName)}</small>
              </div>
            </header>
            <div className='ap-cifras'>
              <span className={g.itemCount === 0 ? 'vacio' : ''}>
                <Gift size={15} />
                <b>{g.itemCount}</b> {g.itemCount === 1 ? 'ítem' : 'ítems'}
              </span>
              <span>
                <Users size={15} />
                <b>{g.members.length}</b>{' '}
                {g.members.length === 1 ? 'miembro' : 'miembros'}
              </span>
            </div>
            <footer>
              <div
                className='ap-pila'
                title={g.members.map((m) => m.name).join(', ')}>
                {g.members.slice(0, 4).map((m) => (
                  <span key={m.id}>
                    {m.photoURL ? (
                      <img
                        src={m.photoURL}
                        alt=''
                        referrerPolicy='no-referrer'
                      />
                    ) : (
                      (m.name || '?').charAt(0).toUpperCase()
                    )}
                  </span>
                ))}
                {g.members.length > 4 && (
                  <span className='mas'>+{g.members.length - 4}</span>
                )}
              </div>
              <time>{formatDate(g.createdAt)}</time>
            </footer>
          </article>
        ))}
        {grupos.length === 0 && <p className='pl-vacio'>Sin resultados.</p>}
      </div>
      {sel && data.groups.find((g) => g.id === sel) && (
        <GroupDetail
          g={data.groups.find((g) => g.id === sel)}
          data={data}
          onClose={cerrar}
        />
      )}
    </>
  );
}

export default Groups;
