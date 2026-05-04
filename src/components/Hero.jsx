export default function Hero({ cfg }) {
  return (
    <section id="top" className="hero">
      <div className="container heroInner">
        <div className="heroCard">
          <p className="kicker">{cfg.hostLine}</p>
          <h1 className="h1">{cfg.title}</h1>
          <p className="lede">
            <strong>{cfg.welcome?.headline || "Welcome!"}</strong>{" "}
            {cfg.welcome?.body}
          </p>

          <div className="heroMeta">
            <div className="metaItem">
              <span className="metaLabel">When</span>
              <span className="metaValue">{cfg.dateText} • {cfg.timeText}</span>
            </div>
            <div className="metaItem">
              <span className="metaLabel">Where</span>
              <span className="metaValue">{cfg.locationName}</span>
            </div>
          </div>

          <div className="btnRow">
            <a className="btn" href="#register">Register</a>
            <a className="btn btnSecondary" href="#study">Study resources</a>
          </div>

          <p className="fineprint">
            Registration deadline: <strong>{cfg.registrationDeadlineText}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}