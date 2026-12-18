function Action({
  titulo,
  texto,
  boton,
  onClick,
  peligro,
  deshabilitado,
  motivo,
}) {
  return (
    <div className='ap-accion'>
      <div>
        <b>{titulo}</b>
        <small>{deshabilitado && motivo ? motivo : texto}</small>
      </div>
      <button
        type='button'
        className={`ap-boton ${peligro ? 'ap-boton-peligro-suave' : ''}`}
        onClick={onClick}
        disabled={deshabilitado}>
        {boton}
      </button>
    </div>
  );
}

export default Action;
