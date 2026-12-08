import { ArrowUpRight, Code2, FileText, Search } from "lucide-react";

const useCases = [
  {
    icon: Search,
    tone: "purple",
    title: "Explore a new idea",
    description: "Pull together background, perspectives, and a starting point for your next big question.",
    prompt: "“Help me get up to speed on…”",
  },
  {
    icon: Code2,
    tone: "cyan",
    title: "Get unstuck on a build",
    description: "Think through an implementation, understand a tricky concept, or get a coding task moving.",
    prompt: "“How would I approach…”",
  },
  {
    icon: FileText,
    tone: "pink",
    title: "Make a long doc useful",
    description: "Find the key points in a PDF and turn a pile of reading into clear next steps.",
    prompt: "“What should I take away from…”",
  },
];

const UseCases = () => (
  <section className="use-cases-section section-pad">
    <div className="page-shell">
      <div className="section-heading section-heading--center">
        <span className="eyebrow">Room for your next idea</span>
        <h2>Whatever you’re working on,<br /><span>start here.</span></h2>
        <p>A few ways to make an AI workspace feel a little more like your workspace.</p>
      </div>
      <div className="use-case-grid">
        {useCases.map(({ icon: Icon, tone, title, description, prompt }) => (
          <article className="use-case-card" key={title}>
            <span className={`use-case-icon use-case-icon--${tone}`}><Icon size={19} /></span>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="use-case-prompt"><span>{prompt}</span><ArrowUpRight size={14} /></div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default UseCases;
