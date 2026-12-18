import { useCallback, useEffect, useState } from 'react';
import { signOut } from 'firebase/auth';
import { httpsCallable } from 'firebase/functions';
import { LogOut, RefreshCw } from 'lucide-react';
import { auth, functions } from '../../firebase';
import { TABS } from './constants';
import Overview from './overview/Overview';
import Users from './users/Users';
import Lists from './lists/Lists';
import Groups from './groups/Groups';
import Admins from './admins/Admins';
import Draws from './draws/Draws';

function Panel({ user }) {
  const [tab, setTab] = useState('resumen');
  const [q, setQ] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);
  const [denegado, setDenegado] = useState(false);

  const load = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      const res = await httpsCallable(functions, 'adminOverview')();
      setData(res.data);
    } catch (e) {
      if (e.code === 'functions/permission-denied') {
        setDenegado(true);
        signOut(auth).finally(() => window.location.replace('/'));
        return;
      }
      setError(`No se pudieron cargar los datos (${e.code}).`);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const me = { uid: user.uid, email: (user.email ?? '').toLowerCase() };
  const ql = q.trim().toLowerCase();
  const titulo = TABS.find(([id]) => id === tab)[1];

  if (denegado || (!data && !error))
    return <p className='pl-vacio pl-centro'>{denegado ? '' : 'Cargando'}</p>;

  return (
    <div className='pn'>
      <aside className='pn-side'>
        <div className='pn-brand'>
          <img src='/logo.png' alt='' width='34' height='34' />
          <span>
            GiftSquad
            <small>Admin</small>
          </span>
        </div>

        <nav className='pn-nav' aria-label='Secciones'>
          {TABS.map(([id, nombre, Icono]) => (
            <button
              key={id}
              type='button'
              className={tab === id ? 'on' : ''}
              aria-current={tab === id ? 'page' : undefined}
              onClick={() => {
                setTab(id);
                setQ('');
              }}>
              <Icono size={18} strokeWidth={2.2} />
              {nombre}
            </button>
          ))}
        </nav>

        <div className='pn-user'>
          <span title={user.email}>{user.email}</span>
          <button
            type='button'
            onClick={() =>
              signOut(auth).finally(() => window.location.replace('/'))
            }>
            <LogOut size={16} strokeWidth={2.2} />
            Salir
          </button>
        </div>
      </aside>

      <main className='pn-main'>
        <header className='pn-top'>
          <div>
            <h1>{titulo}</h1>
          </div>
          <div className='pn-acciones'>
            {tab !== 'resumen' && tab !== 'admins' && (
              <input
                type='search'
                placeholder={`Buscar en ${titulo.toLowerCase()}`}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label='Buscar'
              />
            )}
            <button
              type='button'
              className='pn-refrescar'
              onClick={load}
              disabled={cargando}>
              <RefreshCw
                size={16}
                strokeWidth={2.2}
                className={cargando ? 'gira' : ''}
              />
              Actualizar
            </button>
          </div>
        </header>

        {error && <p className='pl-error'>{error}</p>}
        {data && tab === 'resumen' && <Overview data={data} />}
        {data && tab === 'usuarios' && (
          <Users data={data} q={ql} me={me} onChange={load} />
        )}
        {data && tab === 'listas' && <Lists data={data} q={ql} />}
        {data && tab === 'grupos' && <Groups data={data} q={ql} />}
        {data && tab === 'sorteos' && <Draws data={data} q={ql} />}
        {data && tab === 'admins' && (
          <Admins data={data} me={me} onChange={load} />
        )}
      </main>
    </div>
  );
}

export default Panel;
