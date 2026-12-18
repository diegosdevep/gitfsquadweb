export const capitalize = (t) =>
  (t ?? '').replace(/(^|\s)(\p{L})/gu, (_, a, b) => a + b.toUpperCase());

export const pad2 = (n) => String(n).padStart(2, '0');

export const formatDate = (ms) => {
  if (!ms) return '—';
  const d = new Date(ms);
  return `${pad2(d.getDate())}-${pad2(d.getMonth() + 1)}-${d.getFullYear()}`;
};

export const formatDateTime = (ms) => {
  if (!ms) return 'Nunca';
  const d = new Date(ms);
  return `${formatDate(ms)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
};

export const shorten = (t) => {
  const p = t.split(/\s+/);
  return p.length > 4
    ? `${p
        .slice(0, 4)
        .join(' ')
        .replace(/[,|\-–:;.]+$/, '')}…`
    : t;
};

export const money = (n, moneda) =>
  n == null ? '—' : `${moneda || ''} ${n.toLocaleString('es-AR')}`.trim();

export const shortDay = (d) => `${d.slice(8, 10)}-${d.slice(5, 7)}`;

export const percent = (n, t) => (t ? Math.round((n / t) * 100) : 0);

export const DAY = 86400000;

export const ago = (ms, ahora) => {
  if (!ms) return 'Nunca';
  const dias = Math.floor((ahora - ms) / DAY);
  if (dias < 1) return 'Hoy';
  if (dias === 1) return 'Ayer';
  if (dias < 30) return `Hace ${dias} días`;
  return formatDate(ms);
};
