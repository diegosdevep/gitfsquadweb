import { useMemo } from 'react';
import { Activity, Gift, Users, UsersRound } from 'lucide-react';
import {
  PROVIDER,
  PRIORITY,
  COLORS,
  RESERVATION_STATUS,
  DRAW_STATUS,
} from '../constants';
import { DAY, capitalize, percent } from '../format';
import ChartPanel from '../charts/ChartPanel';
import Kpi from '../charts/Kpi';
import SignupsArea from '../charts/SignupsArea';
import Donut from '../charts/Donut';
import HBars from '../charts/HBars';
import Rank from '../charts/Rank';
import Photo from '../common/Photo';

function Overview({ data }) {
  const s = data.stats;
  const d = useMemo(() => {
    const ahora = data.generatedAt;
    const serie = [];
    for (let i = 29; i >= 0; i--) {
      const dia = new Date(ahora - i * DAY).toISOString().slice(0, 10);
      serie.push([dia, s.signupsLast30d[dia] ?? 0]);
    }
    const nuevos30 = serie.reduce((t, [, v]) => t + v, 0);
    const nuevos7 = serie.slice(-7).reduce((t, [, v]) => t + v, 0);
    const act = { s7: 0, s30: 0, mas: 0, nunca: 0 };
    const prov = {};
    for (const u of data.users) {
      if (u.lastSignIn == null) act.nunca++;
      else if (ahora - u.lastSignIn < 7 * DAY) act.s7++;
      else if (ahora - u.lastSignIn < 30 * DAY) act.s30++;
      else act.mas++;
      const p = PROVIDER[u.provider] ?? 'Otro';
      prov[p] = (prov[p] ?? 0) + 1;
    }
    const vigentes = data.items.filter((i) => !i.isArchived);
    const enGrupos = vigentes.filter((i) => i.groupIds.length > 0).length;
    const porDueno = new Map();
    for (const i of vigentes)
      porDueno.set(i.ownerId, (porDueno.get(i.ownerId) ?? 0) + 1);
    const topUsuarios = [...porDueno.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([id, n]) => {
        const u = data.users.find((x) => x.id === id);
        const nombre = capitalize(u?.displayName) || u?.email || 'Usuario';
        return {
          id,
          nombre,
          valor: n,
          foto: <Photo m={{ photoURL: u?.photoURL, name: nombre }} />,
        };
      });
    const topGrupos = [...data.groups]
      .sort((a, b) => b.itemCount - a.itemCount)
      .filter((g) => g.itemCount > 0)
      .slice(0, 5)
      .map((g) => ({
        id: g.id,
        nombre: g.name,
        sub: capitalize(g.ownerName),
        valor: g.itemCount,
        emoji: g.emoji,
      }));
    const prioridad = ['high', 'wantALot', 'medium', 'low']
      .filter((p) => s.itemsByPriority[p])
      .map((p, i) => ({
        label: PRIORITY[p],
        valor: s.itemsByPriority[p],
        color: COLORS[i === 0 ? 1 : i === 1 ? 2 : i === 2 ? 3 : 4],
      }));
    return {
      serie,
      nuevos30,
      nuevos7,
      act,
      prov,
      vigentes: vigentes.length,
      enGrupos,
      topUsuarios,
      topGrupos,
      prioridad,
    };
  }, [data, s]);

  const activos7 = d.act.s7;
  const reservas = Object.entries(s.reservationsByStatus).map(([k, v]) => ({
    label: RESERVATION_STATUS[k] ?? k,
    valor: v,
    color: '#26262d',
  }));
  const sorteos = data.secretSanta ?? [];
  const contar = (estado) => sorteos.filter((e) => e.status === estado).length;
  const personas = new Set(
    sorteos.flatMap((e) => e.participants.map((p) => p.id)),
  ).size;
  const totalParticipaciones = sorteos.reduce(
    (t, e) => t + e.participants.length,
    0,
  );
  const promedioParticipantes = sorteos.length
    ? Number((totalParticipaciones / sorteos.length).toFixed(1))
    : 0;
  const mayor = Math.max(0, ...sorteos.map((e) => e.participants.length));
  const topSorteos = [...sorteos]
    .sort((a, b) => b.participants.length - a.participants.length)
    .slice(0, 5)
    .map((e) => ({ label: e.name, valor: e.participants.length }));

  return (
    <div className='rs'>
      <div className='rs-kpis'>
        <Kpi
          etiqueta='Usuarios'
          valor={s.users}
          nota={`${d.nuevos30} nuevos en 30 días`}
          icono={Users}
        />
        <Kpi
          etiqueta='Activos 7 días'
          valor={activos7}
          nota={`${percent(activos7, s.users)}% del total`}
          icono={Activity}
        />
        <Kpi
          etiqueta='Grupos'
          valor={s.groups}
          nota={`${s.avgMembersPerGroup} miembros por grupo`}
          icono={UsersRound}
        />
        <Kpi
          etiqueta='Ítems vigentes'
          valor={d.vigentes}
          nota={`${s.itemsArchived} archivados`}
          icono={Gift}
        />
      </div>

      <div className='rs-fila rs-fila-2-1'>
        <ChartPanel
          titulo='Altas de usuarios'
          sub={`${d.nuevos7} en los últimos 7 días · ${d.nuevos30} en 30 días`}>
          <SignupsArea serie={d.serie} />
        </ChartPanel>
        <ChartPanel titulo='Actividad de usuarios' sub='Según último ingreso'>
          <Donut
            centro={`${percent(activos7, s.users)}%`}
            etiqueta='activos 7 días'
            partes={[
              { label: 'Últimos 7 días', valor: d.act.s7, color: COLORS[1] },
              { label: '8 a 30 días', valor: d.act.s30, color: COLORS[2] },
              { label: 'Más de 30 días', valor: d.act.mas, color: COLORS[0] },
              { label: 'Nunca ingresó', valor: d.act.nunca, color: COLORS[4] },
            ]}
          />
          <div className='rs-sep'>
            <h4>Cómo ingresan</h4>
            <HBars
              filas={Object.entries(d.prov).map(([label, valor], i) => ({
                label,
                valor,
                color: COLORS[i % COLORS.length],
              }))}
            />
          </div>
        </ChartPanel>
      </div>

      <div className='rs-fila rs-fila-2'>
        <ChartPanel titulo='Estado de los ítems' sub='Vigentes y archivados'>
          <Donut
            centro={d.vigentes + s.itemsArchived}
            etiqueta='ítems'
            partes={[
              { label: 'En grupos', valor: d.enGrupos, color: COLORS[1] },
              {
                label: 'Solo lista propia',
                valor: d.vigentes - d.enGrupos,
                color: COLORS[2],
              },
              {
                label: 'Archivados',
                valor: s.itemsArchived,
                color: COLORS[4],
              },
            ]}
          />
        </ChartPanel>
        <ChartPanel titulo='Ítems por prioridad' sub='Qué tan deseados son'>
          <HBars filas={d.prioridad} />
        </ChartPanel>
      </div>

      <div className='rs-fila rs-fila-2'>
        <ChartPanel titulo='Usuarios con más ítems' sub='Solo ítems vigentes'>
          <Rank filas={d.topUsuarios} />
        </ChartPanel>
        <ChartPanel titulo='Grupos con más ítems'>
          <Rank filas={d.topGrupos} vacio='Ningún grupo tiene ítems' />
        </ChartPanel>
      </div>

      <div className='rs-fila rs-fila-2'>
        <ChartPanel
          titulo='Amigo Invisible'
          sub='Eventos según el estado del sorteo'>
          <Donut
            centro={sorteos.length}
            etiqueta={sorteos.length === 1 ? 'evento' : 'eventos'}
            partes={[
              {
                label: DRAW_STATUS.drawn,
                valor: contar('drawn'),
                color: COLORS[1],
              },
              {
                label: DRAW_STATUS.completed,
                valor: contar('completed'),
                color: COLORS[3],
              },
              {
                label: DRAW_STATUS.draft,
                valor: contar('draft'),
                color: COLORS[2],
              },
              {
                label: DRAW_STATUS.cancelled,
                valor: contar('cancelled'),
                color: COLORS[4],
              },
            ]}
          />
        </ChartPanel>
        <ChartPanel titulo='Participación en sorteos' sub='Cuánta gente juega'>
          <div className='rs-mini rs-mini-3'>
            <div>
              <b>{personas}</b>
              <span>Personas distintas</span>
            </div>
            <div>
              <b>{promedioParticipantes}</b>
              <span>Promedio por evento</span>
            </div>
            <div>
              <b>{mayor}</b>
              <span>Evento más grande</span>
            </div>
          </div>
          <div className='rs-sub'>
            <h4>Eventos con más participantes</h4>
            <HBars filas={topSorteos} vacio='Todavía no hay eventos' />
          </div>
        </ChartPanel>
      </div>

      <ChartPanel titulo='Otras métricas' sub='Reservas solo como cantidades'>
        <div className='rs-mini rs-mini-3'>
          <div>
            <b>{s.activeLast1d}</b>
            <span>Activos en 24 h</span>
          </div>
          <div>
            <b>{s.reservations}</b>
            <span>Reservas</span>
          </div>
          <div>
            <b>{s.history}</b>
            <span>Regalos en historial</span>
          </div>
        </div>
        {reservas.length > 0 && (
          <div className='rs-sub'>
            <h4>Reservas por estado</h4>
            <HBars filas={reservas} />
          </div>
        )}
      </ChartPanel>
    </div>
  );
}

export default Overview;
