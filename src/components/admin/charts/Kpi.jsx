function Kpi({ etiqueta, valor, nota, icono: Icono }) {
  return (
    <div className='rs-kpi'>
      <span className='rs-kpi-ico'>
        <Icono size={18} strokeWidth={2.2} />
      </span>
      <span className='rs-kpi-et'>{etiqueta}</span>
      <b className='rs-kpi-val'>{valor}</b>
      <small>{nota}</small>
    </div>
  );
}

export default Kpi;
