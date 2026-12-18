import { useState } from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import Modal from './Modal';

function Confirm({
  titulo,
  texto,
  boton,
  peligro,
  escribir,
  trabajando,
  error,
  onConfirmar,
  onCancelar,
}) {
  const [valor, setValor] = useState('');
  const listo =
    !escribir || valor.trim().toLowerCase() === escribir.toLowerCase();
  return (
    <Modal
      titulo={titulo}
      sub='Esta acción queda registrada'
      icono={
        <span className='ap-emoji'>
          {peligro ? <ShieldAlert size={22} /> : <ShieldCheck size={22} />}
        </span>
      }
      onClose={trabajando ? () => {} : onCancelar}>
      <p className='ap-conf-texto'>{texto}</p>
      {escribir && (
        <label className='ap-conf-campo'>
          <span>
            Para confirmar, escribí <b>{escribir}</b>
          </span>
          <input
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            autoFocus
            autoComplete='off'
          />
        </label>
      )}
      {error && <p className='ap-conf-error'>{error}</p>}
      <div className='ap-conf-botones'>
        <button
          type='button'
          className='ap-boton'
          onClick={onCancelar}
          disabled={trabajando}>
          Cancelar
        </button>
        <button
          type='button'
          className={`ap-boton ${peligro ? 'ap-boton-peligro' : 'ap-boton-oscuro'}`}
          onClick={onConfirmar}
          disabled={!listo || trabajando}>
          {trabajando ? 'Procesando…' : boton}
        </button>
      </div>
    </Modal>
  );
}

export default Confirm;
