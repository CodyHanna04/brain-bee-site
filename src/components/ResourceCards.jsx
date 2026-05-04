function Resource({ title, desc, href }) {
  const disabled = !href;
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{desc}</p>
      <a
        className="btn btnSecondary"
        href={href || "#"}
        target="_blank"
        rel="noreferrer"
        aria-disabled={disabled}
        onClick={(e) => {
          if (disabled) {
            e.preventDefault();
            alert("Link not added yet. Paste it into eventConfig.js when you receive it.");
          }
        }}
      >
        Open
      </a>
    </div>
  );
}

export default function ResourceCards({ cfg }) {
  return (
    <div className="cardGrid">
      <Resource
        title="BrainFacts book (free)"
        desc="A popular recommended study resource for Brain Bee preparation."
        href={cfg.links.brainFactsBook}
      />
      <Resource
        title="Sample questions"
        desc="Practice questions to get familiar with the competition format."
        href={cfg.links.sampleQuestions}
      />
      <Resource
        title="FAQs"
        desc="Overview of competition rules and what to expect."
        href={cfg.links.faqs}
      />
      <Resource
        title="Study materials"
        desc="Extra curated resources for study and review."
        href={cfg.links.studyMaterials}
      />
    </div>
  );
}