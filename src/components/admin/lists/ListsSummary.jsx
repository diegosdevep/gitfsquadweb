import { PRIORITY } from '../constants';

function ListsSummary({ items, listas, groupName, titulo, onAll }) {
  const prioridad = {};
  const plata_ = {};
  const grupos = new Map();
  for (const i of items) {
    prioridad[i.priority] = (prioridad[i.priority] ?? 0) + 1;
    if (i.price != null)
      plata_[i.currency || '—'] = (plata_[i.currency || '—'] ?? 0) + i.price;
    for (const g of i.groupIds) grupos.set(g, (grupos.get(g) ?? 0) + 1);
  }
  const maxP = Math.max(1, ...Object.values(prioridad));
  const topGrupos = [...grupos.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const orden = ['high', 'wantALot', 'medium', 'low'];

  return (
    <aside className='ap-lateral'>
      {titulo && (
        <div className='ap-lat-titulo'>
          <b>{titulo}</b>
          <button type='button' onClick={onAll}>
            Ver todas
          </button>
        </div>
      )}
      <div className='ap-lat-cifras'>
        <div>
          <b>{listas}</b>
          <span>{listas === 1 ? 'lista' : 'listas'}</span>
        </div>
        <div>
          <b>{items.length}</b>
          <span>{items.length === 1 ? 'ítem' : 'ítems'}</span>
        </div>
      </div>

      <section>
        <h4>Por prioridad</h4>
        {orden
          .filter((p) => prioridad[p])
          .map((p) => (
            <div className='ap-lat-barra' key={p}>
              <span>{PRIORITY[p]}</span>
              <div>
                <i style={{ width: `${(prioridad[p] / maxP) * 100}%` }} />
              </div>
              <b>{prioridad[p]}</b>
            </div>
          ))}
      </section>

      {topGrupos.length > 0 && (
        <section>
          <h4>Grupos con más ítems</h4>
          {topGrupos.map(([id, n]) => (
            <div className='ap-lat-fila' key={id}>
              <span>{groupName.get(id) ?? 'Grupo borrado'}</span>
              <b>{n}</b>
            </div>
          ))}
        </section>
      )}

      {Object.keys(plata_).length > 0 && (
        <section>
          <h4>Valor total</h4>
          {Object.entries(plata_).map(([m, n]) => (
            <div className='ap-lat-fila' key={m}>
              <span>{m}</span>
              <b>{n.toLocaleString('es-AR', { maximumFractionDigits: 0 })}</b>
            </div>
          ))}
        </section>
      )}
    </aside>
  );
}

export default ListsSummary;
