import Section from "../components/Section";

export default function PracticeSessionsPage({ cfg }) {
  const sessions = cfg.practiceSessions || [];

  return (
    <main>
      <Section
        id="practice"
        title="Practice Sessions"
        subtitle="Optional sessions to help students prepare. Details will be updated here as they are confirmed."
      >
        {sessions.length === 0 ? (
          <div className="card">
            <h3>Schedule: To be announced</h3>
            <p className="lede" style={{ marginBottom: 0 }}>
              Practice session dates and times will be posted here once confirmed. Please check back closer to the event date.
            </p>
          </div>
        ) : (
          <div className="cardGrid">
            {sessions.map((s, idx) => (
              <div className="card" key={idx}>
                <h3>{s.dateText}</h3>
                <p className="big">{s.timeText}</p>
                <p>{s.locationText}</p>
              </div>
            ))}
          </div>
        )}

        <div className="callout" style={{ marginTop: 18 }}>
          <div>
            <h3>Study resources</h3>
            <p>We recommend reviewing the BrainFacts book and other resources prior to attending.</p>
          </div>
          <a className="btn btnSecondary" href={cfg.links.brainFactsBook} target="_blank" rel="noreferrer">
            Open BrainFacts
          </a>
        </div>
      </Section>
    </main>
  );
}