import { useEffect } from 'react';
import { X } from 'lucide-react';

function Modal({ titulo, sub, icono, onClose, children }) {
  useEffect(() => {
    const tecla = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [onClose]);

  return (
    <div
      className='ap-fondo'
      role='presentation'
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div
        className='ap-modal'
        role='dialog'
        aria-modal='true'
        aria-label={titulo}>
        <header>
          {icono}
          <div>
            <h2>{titulo}</h2>
            <small>{sub}</small>
          </div>
          <button
            type='button'
            className='ap-cerrar'
            onClick={onClose}
            aria-label='Cerrar'>
            <X size={18} />
          </button>
        </header>
        <div className='ap-modal-cuerpo'>{children}</div>
      </div>
    </div>
  );
}

export default Modal;
