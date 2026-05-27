import { useState, useEffect, useCallback } from "react";

export const gallerySlides = [
  { src: "/brain.png", alt: "Human brain anatomy diagram", caption: "Brain anatomy reference" },
  { placeholder: true, label: "Brain Bee Event Photo" },
  { placeholder: true, label: "Brain Bee Event Photo" },
];

function Gallery() {
  const [current, setCurrent] = useState(0);
  const total = gallerySlides.length;

  const next = useCallback(() => setCurrent(i => (i + 1) % total), [total]);
  const prev = () => setCurrent(i => (i - 1 + total) % total);

  useEffect(() => {
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [next]);

  const slide = gallerySlides[current];

  return (
    <figure className="gallery" aria-label="Brain Bee photo gallery" aria-roledescription="carousel">
      <div className="galleryStage" aria-live="polite" aria-atomic="true">
        {slide.placeholder ? (
          <div className="galleryPlaceholder" aria-label={slide.label}>
            <span>{slide.label}</span>
          </div>
        ) : (
          <img src={slide.src} alt={slide.alt} className="galleryImg" />
        )}
      </div>

      <button className="galleryBtn galleryPrev" onClick={prev} aria-label="Previous photo">&#8249;</button>
      <button className="galleryBtn galleryNext" onClick={next} aria-label="Next photo">&#8250;</button>

      {slide.caption && (
        <figcaption className="galleryCaption">{slide.caption}</figcaption>
      )}

      <div className="galleryDots" role="tablist" aria-label="Gallery slides">
        {gallerySlides.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === current}
            aria-label={`Slide ${i + 1} of ${total}`}
            className={"galleryDot" + (i === current ? " active" : "")}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </figure>
  );
}

function PracticeTeaser({ cfg }) {
  const next = cfg.practiceSessions?.[0];

  return (
    <div className="practiceTeaser" aria-label="Upcoming practice session">
      <div className="practiceTeaserInfo">
        <span className="practiceTeaserBadge">Practice Session</span>
        {next ? (
          <>
            <p className="practiceTeaserDate">{next.dateText}</p>
            <p className="practiceTeaserMeta">{next.timeText}{next.locationText ? ` • ${next.locationText}` : ""}</p>
          </>
        ) : (
          <p className="practiceTeaserDate">Keep an eye out for the schedule!</p>
        )}
      </div>
      <a
        className="btn practiceTeaserBtn"
        href={cfg.links.register}
        target="_blank"
        rel="noreferrer"
        aria-label="Sign up for practice session via registration form"
      >
        Sign Up
      </a>
    </div>
  );
}

export default function Hero({ cfg }) {
  return (
    <section id="top" className="hero" aria-label="Event banner">
      <div className="container heroLayout">
        <div className="heroCard">
          <p className="kicker">{cfg.hostLine}</p>
          <h1 className="h1">{cfg.title}</h1>
          <p className="lede">
            <strong>{cfg.welcome?.headline || "Welcome!"}</strong>{" "}
            {cfg.welcome?.body}
          </p>

          <div className="heroMeta" aria-label="Event date and location">
            <div className="metaItem">
              <span className="metaLabel">When</span>
              <span className="metaValue">{cfg.dateText} &bull; {cfg.timeText}</span>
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

        <div className="heroGalleryCol">
          <Gallery />
          <PracticeTeaser cfg={cfg} />
        </div>
      </div>
    </section>
  );
}
