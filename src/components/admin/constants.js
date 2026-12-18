import {
  Gift,
  LayoutDashboard,
  ShieldCheck,
  Shuffle,
  Users,
  UsersRound,
} from 'lucide-react';

export const TABS = [
  ['resumen', 'Resumen', LayoutDashboard],
  ['usuarios', 'Usuarios', Users],
  ['listas', 'Listas', Gift],
  ['grupos', 'Grupos', UsersRound],
  ['sorteos', 'Amigo Invisible', Shuffle],
  ['admins', 'Admins', ShieldCheck],
];

export const PRIORITY = {
  low: 'Me gustaría',
  medium: 'Lo quiero',
  wantALot: 'Lo quiero mucho',
  high: '¡Lo necesito!',
};

export const DRAW_STATUS = {
  draft: 'Esperando sorteo',
  drawn: 'Sorteado',
  completed: 'Finalizado',
  cancelled: 'Cancelado',
};

export const RESERVATION_STATUS = {
  reserved: 'Reservado',
  purchased: 'Comprado',
  released: 'Liberado',
  delivered: 'Entregado',
};

export const COLORS = ['#26262d', '#ff6a1a', '#2952e3', '#00c896', '#b9b9c2'];

export const PROVIDER = {
  'google.com': 'Google',
  'apple.com': 'Apple',
  password: 'Email',
};
