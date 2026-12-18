import { httpsCallable } from 'firebase/functions';
import { functions } from '../../firebase';

export const call = async (nombre, datos) => {
  try {
    const res = await httpsCallable(functions, nombre)(datos);
    return res.data;
  } catch (e) {
    const generico =
      e.code === 'functions/internal' ||
      e.code === 'functions/unavailable' ||
      !e.message;
    throw new Error(
      generico ? 'No se pudo completar la acción. Probá de nuevo.' : e.message,
    );
  }
};
