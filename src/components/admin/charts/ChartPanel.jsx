function ChartPanel({ titulo, sub, children, className = '' }) {
  return (
    <section className={`rs-panel ${className}`}>
      <header>
        <h3>{titulo}</h3>
        {sub && <small>{sub}</small>}
      </header>
      {children}
    </section>
  );
}

export default ChartPanel;
