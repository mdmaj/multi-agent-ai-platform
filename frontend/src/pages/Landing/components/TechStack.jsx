const technologies = [
  { name: "React", role: "Interface" },
  { name: "Vite", role: "Build" },
  { name: "LangGraph", role: "Orchestration" },
  { name: "OpenRouter", role: "Models" },
  { name: "Tavily", role: "Web search" },
  { name: "Qdrant", role: "Vector search" },
];

const TechStack = () => (
  <section className="stack-section section-pad">
    <div className="page-shell">
      <div className="stack-heading">
        <div><span className="eyebrow">Under the hood</span><h2>Built to bring the pieces together.</h2></div>
        <p>Thoughtful tools power the workflows behind your everyday AI workspace.</p>
      </div>
      <div className="stack-grid">
        {technologies.map(({ name, role }, index) => (
          <div className="stack-item" key={name}>
            <span className={`stack-mark stack-mark--${index + 1}`}>{name.slice(0, 1)}</span>
            <span className="stack-name"><strong>{name}</strong><small>{role}</small></span>
            <span className="stack-status"><span /> Connected</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TechStack;
