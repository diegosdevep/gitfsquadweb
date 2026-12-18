import { useCallback, useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { DAY, capitalize, ago } from '../format';
import { PROVIDER } from '../constants';
import UserDetail from './UserDetail';
import Photo from '../common/Photo';

const USER_ORDER = {
  ingreso: (a, b) => (b.lastSignIn ?? 0) - (a.lastSignIn ?? 0),
  alta: (a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0),
  items: (a, b) => b.itemCount - a.itemCount,
  nombre: (a, b) =>
    (a.displayName || a.email).localeCompare(b.displayName || b.email),
};

function Users({ data, q, me, onChange }) {
  const ahora = useMemo(() => Date.now(), [data]);
  const [vista, setVista] = useState('todos');
  const [orden, setOrden] = useState('ingreso');
  const [sel, setSel] = useState(null);
  const cerrar = useCallback(() => setSel(null), []);
  const cumple = (u, v) => {
    const activo = u.lastSignIn != null && ahora - u.lastSignIn < 7 * DAY;
    return v === 'todos' || (v === 'activos' ? activo : !activo);
  };
  const total = (v) => data.users.filter((u) => cumple(u, v)).length;
  const filas = data.users
    .filter((u) =>
      `${u.displayName} ${u.email} ${u.username}`.toLowerCase().includes(q),
    )
    .filter((u) => cumple(u, vista))
    .sort(USER_ORDER[orden]);
  const elegido = sel && data.users.find((u) => u.id === sel);

  return (
    <>
      <div className='ap-barra'>
        <div className='ap-segmentos' role='tablist'>
          {[
            ['todos', 'Todos'],
            ['activos', 'Activos (7 días)'],
            ['inactivos', 'Inactivos'],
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
          value={orden}
          onChange={(e) => setOrden(e.target.value)}
          aria-label='Ordenar'>
          <option value='ingreso'>Último ingreso</option>
          <option value='alta'>Más nuevos</option>
          <option value='items'>Más ítems</option>
          <option value='nombre'>Nombre</option>
        </select>
      </div>
      <div className='ap-usuarios'>
        <div className='ap-u-cab' aria-hidden='true'>
          <span />
          <span>Usuario</span>
          <span>Ingresa con</span>
          <span>Último ingreso</span>
          <span>Grupos</span>
          <span>Ítems</span>
          <span />
        </div>
        {filas.map((u) => {
          const nombre = capitalize(u.displayName) || u.email;
          return (
            <button
              type='button'
              className='ap-u'
              key={u.id}
              onClick={() => setSel(u.id)}>
              <Photo m={{ photoURL: u.photoURL, name: nombre }} grande />
              <span className='ap-u-quien'>
                <b>
                  {nombre}
                  {u.isAdmin && <span className='ap-u-admin'>Admin</span>}
                  {u.disabled && <span className='ap-u-mal'>Pausada</span>}
                </b>
                <small>{u.username ? `@${u.username}` : u.email}</small>
              </span>
              <span className='ap-u-prov'>
                {PROVIDER[u.provider] ?? u.provider ?? '—'}
              </span>
              <span className='ap-u-ing'>{ago(u.lastSignIn, ahora)}</span>
              <span className='ap-u-num'>{u.groupCount}</span>
              <span className='ap-u-num'>{u.itemCount}</span>
              <ChevronRight size={16} className='ap-flecha' />
            </button>
          );
        })}
        {filas.length === 0 && <p className='pl-vacio'>Sin resultados.</p>}
      </div>
      {elegido && (
        <UserDetail
          u={elegido}
          data={data}
          me={me}
          onChange={onChange}
          onClose={cerrar}
        />
      )}
    </>
  );
}

export default Users;
