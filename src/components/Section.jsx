export default function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <header className="sectionHeader">
          <h2 className="h2">{title}</h2>
          {subtitle ? <p className="subtitle">{subtitle}</p> : null}
        </header>
        {children}
      </div>
    </section>
  );
}