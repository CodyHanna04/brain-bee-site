import { downloadICS } from "../utils/calendar";

export default function InfoGrid({ cfg }) {
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(cfg.address);
      alert("Address copied!");
    } catch {
      alert("Could not copy. You can select and copy the address manually.");
    }
  }

  return (
    <div className="cardGrid">
      <div className="card">
        <h3>Date & Time</h3>
        <p className="big">{cfg.dateText}</p>
        <p>{cfg.timeText}</p>
        <button
            className="btn btnSecondary"
            onClick={() =>
                downloadICS({
                title: `${cfg.title} — Baltimore County Competition`,
                description: "Baltimore County Local Brain Bee at Stevenson University. See the website for details and registration.",
                location: `${cfg.locationName}, ${cfg.address}`,
                startISO: cfg.calendar.startISO,
                endISO: cfg.calendar.endISO,
                filename: "brain-bee.ics",
                })
            }
            >
            Add to Calendar
        </button>
      </div>

      <div className="card">
        <h3>Location</h3>
        <p className="big">{cfg.locationName}</p>
        <p>{cfg.address}</p>
        <div className="btnRow">
          <button className="btn btnSecondary" onClick={copyAddress}>Copy address</button>
          <a className="btn btnSecondary" href={cfg.links.googleMaps} target="_blank" rel="noreferrer">Maps</a>
        </div>
      </div>

      <div className="card">
        <h3>Key rules</h3>
        <ul className="bullets compact">
          <li>{cfg.notes.eligibility}</li>
          <li>{cfg.notes.sponsorRule}</li>
          <li>{cfg.notes.cost}</li>
        </ul>
      </div>
    </div>
  );
}