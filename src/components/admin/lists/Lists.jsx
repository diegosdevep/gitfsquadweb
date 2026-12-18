import { useMemo, useState } from 'react';
import { ChevronRight, Gift } from 'lucide-react';
import { capitalize } from '../format';
import Photo from '../common/Photo';
import ItemRow from '../common/ItemRow';
import ListsSummary from './ListsSummary';

function Lists({ data, q }) {
  const [abierto, setAbierto] = useState(null);
  const [vista, setVista] = useState('activos');
  const groupName = useMemo(
    () => new Map(data.groups.map((g) => [g.id, g.name])),
    [data.groups],
  );
  const visible = (i, v) =>
    v === 'todos' || (v === 'archivados') === i.isArchived;
  const porDueno = useMemo(() => {
    const m = new Map();
    for (const i of data.items)
      if (visible(i, vista)) m.set(i.ownerId, [...(m.get(i.ownerId) ?? []), i]);
    return m;
  }, [data.items, vista]);
  const total = (v) => data.items.filter((i) => visible(i, v)).length;
  const duenos = data.users
    .filter((u) => porDueno.has(u.id))
    .filter((u) => `${u.displayName} ${u.email}`.toLowerCase().includes(q))
    .sort((a, b) => porDueno.get(b.id).length - porDueno.get(a.id).length);

  const elegida = duenos.find((u) => u.id === abierto);

  return (
    <div className='pl-lista'>
      <div className='ap-barra'>
        <div className='ap-segmentos' role='tablist'>
          {[
            ['activos', 'Activos'],
            ['archivados', 'Archivados'],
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
      </div>
      <div className='ap-cols'>
        <div className='ap-listas'>
          {duenos.map((u) => {
            const items = porDueno.get(u.id);
            const open = abierto === u.id;
            const nombre = capitalize(u.displayName) || u.email;
            return (
              <section
                className={`ap-grupo ap-lista ${open ? 'abierto' : ''}`}
                key={u.id}>
                <button
                  type='button'
                  className='ap-cabecera'
                  onClick={() => setAbierto(open ? null : u.id)}
                  aria-expanded={open}>
                  <Photo m={{ photoURL: u.photoURL, name: nombre }} grande />
                  <span className='ap-quien'>
                    <b>Lista {nombre.split(/[\s@]/)[0]}</b>
                    <small>{nombre}</small>
                  </span>
                  <span className='ap-miniaturas'>
                    {items
                      .filter((i) => i.imageURL)
                      .slice(0, 4)
                      .map((i) => (
                        <img
                          key={i.id}
                          src={i.imageURL}
                          alt=''
                          loading='lazy'
                          referrerPolicy='no-referrer'
                        />
                      ))}
                    {items.length > 4 && (
                      <span className='mas'>+{items.length - 4}</span>
                    )}
                  </span>
                  <span className='ap-total'>
                    <Gift size={13} />
                    {items.length}
                  </span>
                  <ChevronRight size={16} className='ap-flecha' />
                </button>
                {open && (
                  <ul className='ap-filas ap-filas-modal'>
                    {items.map((i) => (
                      <ItemRow key={i.id} i={i} groupName={groupName} />
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
        {duenos.length === 0 && <p className='pl-vacio'>Sin resultados.</p>}
        <ListsSummary
          items={
            elegida
              ? porDueno.get(elegida.id)
              : duenos.flatMap((u) => porDueno.get(u.id))
          }
          listas={elegida ? 1 : duenos.length}
          groupName={groupName}
          titulo={
            elegida
              ? `Lista ${capitalize(elegida.displayName || elegida.email).split(/[\s@]/)[0]}`
              : null
          }
          onAll={() => setAbierto(null)}
        />
      </div>
    </div>
  );
}

export default Lists;
