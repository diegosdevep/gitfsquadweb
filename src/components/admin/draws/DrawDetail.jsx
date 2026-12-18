import { Shuffle } from 'lucide-react';
import { DRAW_STATUS } from '../constants';
import { capitalize, formatDate, money } from '../format';
import Photo from '../common/Photo';
import Modal from '../common/Modal';

function DrawDetail({ e, onClose }) {
  const sorteado = e.status === 'drawn' || e.status === 'completed';
  return (
    <Modal
      titulo={e.name}
      sub={`Organiza ${capitalize(e.organizerName)}`}
      icono={
        <span className='ap-emoji'>
          <Shuffle size={22} />
        </span>
      }
      onClose={onClose}>
      <h4>Evento</h4>
      <dl className='ap-ajustes'>
        <div>
          <dt>Estado</dt>
          <dd>{DRAW_STATUS[e.status] ?? e.status}</dd>
        </div>
        <div>
          <dt>Creado</dt>
          <dd>{formatDate(e.createdAt)}</dd>
        </div>
        {sorteado && (
          <div>
            <dt>Sorteado</dt>
            <dd>{formatDate(e.drawnAt)}</dd>
          </div>
        )}
        <div>
          <dt>Fecha del intercambio</dt>
          <dd>{formatDate(e.exchangeDate)}</dd>
        </div>
        <div>
          <dt>Presupuesto</dt>
          <dd>{e.budget != null ? money(e.budget, e.currency) : '—'}</dd>
        </div>
      </dl>
      {e.exclusions && (
        <>
          <h4>Exclusiones · {e.exclusions.length}</h4>
          {e.exclusions.length === 0 ? (
            <p className='pl-vacio'>Este evento no tiene exclusiones.</p>
          ) : (
            <ul className='ap-exclusiones'>
              {e.exclusions.map((r, i) => (
                <li key={i}>
                  <b>{capitalize(r.from)}</b>
                  <span>no le regala a</span>
                  <b>{capitalize(r.to)}</b>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      <h4>Participantes · {e.participants.length}</h4>
      <ul className='ap-miembros'>
        {e.participants.map((p) => (
          <li key={p.id}>
            <Photo m={p} />
            <span>{capitalize(p.name)}</span>
            {p.id === e.organizerId && <em>Organiza</em>}
          </li>
        ))}
      </ul>
    </Modal>
  );
}

export default DrawDetail;
