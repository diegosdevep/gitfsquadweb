import { useCallback, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { DRAW_STATUS } from '../constants';
import { capitalize, formatDate } from '../format';
import DrawDetail from './DrawDetail';

function Draws({ data, q }) {
  const [vista, setVista] = useState('todos');
  const [sel, setSel] = useState(null);
  const cerrar = useCallback(() => setSel(null), []);
  const todos = data.secretSanta ?? [];
  const cumple = (e, v) =>
    v === 'todos' ||
    (v === 'sorteados'
      ? e.status === 'drawn' || e.status === 'completed'
      : e.status === 'draft' || e.status === 'cancelled');
  const total = (v) => todos.filter((e) => cumple(e, v)).length;
  const filas = todos
    .filter((e) => `${e.name} ${e.organizerName}`.toLowerCase().includes(q))
    .filter((e) => cumple(e, vista));
  const elegido = sel && todos.find((e) => e.id === sel);

  return (
    <>
      <div className='ap-barra'>
        <div className='ap-segmentos' role='tablist'>
          {[
            ['todos', 'Todos'],
            ['sorteados', 'Sorteados'],
            ['pendientes', 'Sin sortear'],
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
      <section className='rs-panel rs-sorteos'>
        {filas.length === 0 ? (
          <p className='pl-vacio'>Sin resultados.</p>
        ) : (
          <ul className='rs-eventos'>
            {filas.map((e) => (
              <li key={e.id}>
                <button
                  type='button'
                  className='rs-ev-fila'
                  onClick={() => setSel(e.id)}>
                  <span className='rs-ev-n'>
                    {e.name}
                    <small>
                      Organiza {capitalize(e.organizerName)}
                      {e.drawnAt
                        ? ` · sorteado el ${formatDate(e.drawnAt)}`
                        : ` · creado el ${formatDate(e.createdAt)}`}
                    </small>
                  </span>
                  <span className={`rs-estado rs-estado-${e.status}`}>
                    {DRAW_STATUS[e.status] ?? e.status}
                  </span>
                  <span className='ap-pila'>
                    {e.participants.slice(0, 4).map((p) => (
                      <span key={p.id}>
                        {p.photoURL ? (
                          <img
                            src={p.photoURL}
                            alt=''
                            referrerPolicy='no-referrer'
                          />
                        ) : (
                          (p.name || '?').charAt(0).toUpperCase()
                        )}
                      </span>
                    ))}
                    {e.participants.length > 4 && (
                      <span className='mas'>+{e.participants.length - 4}</span>
                    )}
                  </span>
                  <b className='rs-ev-c'>
                    {e.participants.length}{' '}
                    {e.participants.length === 1
                      ? 'participante'
                      : 'participantes'}
                  </b>
                  <ChevronRight size={16} className='ap-flecha' />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      {elegido && <DrawDetail e={elegido} onClose={cerrar} />}
    </>
  );
}

export default Draws;
