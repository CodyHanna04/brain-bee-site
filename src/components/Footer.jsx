export default function Footer({ cfg }) {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footerInner">
        <div>
          <div className="footerBrand">🐝 {cfg.title}</div>
          <p className="footerSmall">{cfg.locationName}</p>
          <p className="footerSponsor">
            Sponsored by Stevenson University, Psychology Department &ndash; Morgan State University, Psi Chi Chapter
          </p>
        </div>
        <div className="footerLinks">
          <a href={`mailto:${cfg.contactEmail}`}>Contact: {cfg.contactEmail}</a>
          <a href={cfg.links.invitationPdf} target="_blank" rel="noreferrer">Invitation PDF</a>
          <a href={cfg.links.usaBrainBeeChapters} target="_blank" rel="noreferrer">USA Brain Bee</a>
        </div>
      </div>
    </footer>
  );
}