import "./styles.css";
import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import { eventConfig } from "./data/eventConfig";

import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Section from "./components/Section";
import InfoGrid from "./components/InfoGrid";
import Footer from "./components/Footer";
import PracticeSessionsPage from "./pages/PracticeSessionsPage";

function Countdown() {
  const targetDate = new Date(eventConfig.calendar.startISO);

  const calculateTime = () => {
    const now = new Date();
    let difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="card" style={{ marginTop: "20px", textAlign: "center" }}>
      <h3>Competition Countdown</h3>

      <p className="big" aria-live="polite" aria-label={`${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes until the competition`}>
        {timeLeft.days} days &bull; {timeLeft.hours} hours &bull; {timeLeft.minutes} minutes
      </p>

      <p className="fineprint">
        until the Baltimore County Brain Bee begins
      </p>
    </div>
  );
}

function Home() {
  return (
    <main id="main-content">
      <Hero cfg={eventConfig} />

      <Section id="countdown" title="Competition Countdown">
        <Countdown />
      </Section>

      <Section
        id="details"
        title="Event Details"
        subtitle="Everything you need to attend and compete."
      >
        <InfoGrid cfg={eventConfig} />
      </Section>

      {/* ── Reordered: About → Registration → Study → How it works → Questions ── */}

      <Section
        id="about"
        title="About the Brain Bee"
        subtitle="An international neuroscience competition."
      >
        <p className="lede">
          The Brain Bee is an international neuroscience competition founded in
          1999 by neuroscientist Dr. Norbert Myslinski. The competition inspires
          high school students to explore the brain and pursue careers in
          neuroscience.
        </p>

        <p className="lede">
          Students compete locally and may advance to national and international
          competitions after winning their regional Brain Bee.
        </p>

        <a
          className="textLink"
          href={eventConfig.links.usaBrainBeeChapters}
          target="_blank"
          rel="noreferrer"
        >
          View USA Brain Bee chapters &rarr;
        </a>
      </Section>

      <Section id="register" title="Registration" subtitle="Ready to sign up?">
        <div className="cardGrid">
          <div className="card">
            <h3>Register Online</h3>

            <p>
              Students must register with parental permission and faculty
              sponsor approval.
            </p>

            <a
              className="btn"
              href={eventConfig.links.register}
              target="_blank"
              rel="noreferrer"
            >
              Go to Registration
            </a>

            <p className="fineprint">
              Deadline: <strong>{eventConfig.registrationDeadlineText}</strong>
            </p>
          </div>

          <div className="card">
            <h3>Location</h3>

            <p>
              <strong>{eventConfig.locationName}</strong>
            </p>

            <p>{eventConfig.address}</p>

            <a
              className="btn btnSecondary"
              href={eventConfig.links.googleMaps}
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </Section>

      <Section
        id="study"
        title="Study Resources"
        subtitle="Recommended materials for preparing."
      >
        <div className="cardGrid">

          <div className="card">
            <h3>BrainFacts Book</h3>
            <p>The official study guide used by Brain Bee competitions.</p>

            <a
              className="btn btnSecondary"
              href={eventConfig.links.brainFactsBook}
              target="_blank"
              rel="noreferrer"
            >
              Read the Book
            </a>
          </div>

          <div className="card">
            <h3>BrainFacts Website</h3>
            <p>Additional neuroscience articles and educational resources.</p>

            <a
              className="btn btnSecondary"
              href="https://www.brainfacts.org/"
              target="_blank"
              rel="noreferrer"
            >
              Visit BrainFacts
            </a>
          </div>

          <div className="card">
            <h3>Brain Imaging Guide</h3>
            <p>Learn how MRI, CT, PET and EEG scans are used to study the brain.</p>

            <a
              className="btn btnSecondary"
              href="https://courses.lumenlearning.com/boundless-psychology/chapter/brain-imaging-techniques/"
              target="_blank"
              rel="noreferrer"
            >
              Learn Imaging
            </a>
          </div>

          <div className="card">
            <h3>Interactive Brain Atlas</h3>
            <p>Explore brain structures using interactive MRI brain maps.</p>

            <a
              className="btn btnSecondary"
              href="https://human.brain-map.org/mri_viewers/data"
              target="_blank"
              rel="noreferrer"
            >
              Open Atlas
            </a>
          </div>

          <div className="card">
            <h3>Brain Histology Slides</h3>
            <p>Study neural tissue slides and brain structure images.</p>

            <a
              className="btn btnSecondary"
              href="http://brainmaps.org/index.php?action=viewslides&datid=99"
              target="_blank"
              rel="noreferrer"
            >
              View Slides
            </a>
          </div>

          <div className="card">
            <h3>Youth Neuroscience Movement</h3>
            <p>Global initiative promoting neuroscience education.</p>

            <a
              className="btn btnSecondary"
              href="https://youthneuro.org"
              target="_blank"
              rel="noreferrer"
            >
              Visit Site
            </a>
          </div>

        </div>
      </Section>

      <Section
        id="how"
        title="How the Competition Works"
        subtitle="Students are tested on their neuroscience knowledge."
      >
        <ul className="bullets">
          <li>Written and oral multiple-choice neuroscience questions</li>
          <li>Case studies identifying neurological disorders</li>
          <li>Brain anatomy identification</li>
          <li>Brain imaging interpretation (MRI, CT, PET, EEG)</li>
          <li>Top scorers advance to elimination rounds</li>
          <li>{eventConfig.notes.eligibility}</li>
          <li>{eventConfig.notes.sponsorRule}</li>
          <li>
            Registration deadline:{" "}
            <strong>{eventConfig.registrationDeadlineText}</strong>
          </li>
          <li>
            Consent/sponsor forms can be emailed to{" "}
            <a href={`mailto:${eventConfig.contactEmail}`}>
              {eventConfig.contactEmail}
            </a>
          </li>
        </ul>

        <div className="callout">
          <div>
            <h3>Download the official invitation letter</h3>
            <p>Includes event details and consent forms.</p>
          </div>

          <a
            className="btn btnSecondary"
            href={eventConfig.links.invitationPdf}
            target="_blank"
            rel="noreferrer"
          >
            Open PDF
          </a>
        </div>
      </Section>

      <Section
        id="questions"
        title="Sample Brain Bee Questions"
        subtitle="Examples of the types of questions students may see."
      >
        <div className="cardGrid">
          <div className="card">
            <ul className="bullets compact">
              <li>Approximately how many neurons are in the human brain?</li>
              <li>Name the device that measures brain waves.</li>
              <li>Which neurotransmitter does Prozac affect?</li>
              <li>The biologic clock is located in what part of the brain?</li>
            </ul>
          </div>

          <div className="card">
            <ul className="bullets compact">
              <li>Prosopagnosia is difficulty recognizing what?</li>
              <li>What chromosome mutation causes Huntington's disease?</li>
              <li>What does PET stand for in brain imaging?</li>
              <li>What molecule accumulates in Alzheimer's plaques?</li>
            </ul>
          </div>

          <div className="card questionsImg">
            <img
              src="/brain.png"
              alt="Colorful brain anatomy diagram showing cortical regions"
              className="questionsImgEl"
            />
            <p className="fineprint" style={{ textAlign: "center", marginTop: "8px" }}>
              Brain anatomy reference
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/practice"
          element={<PracticeSessionsPage cfg={eventConfig} />}
        />
      </Routes>

      <Footer cfg={eventConfig} />
    </>
  );
}
