import {
  ArrowUpRight,
  Code2,
  Eye,
  FileText,
  Globe2,
  MessageSquareText,
  Presentation,
} from "lucide-react";

const featureCards = [
  {
    icon: Globe2,
    tone: "purple",
    title: "Research with context",
    description: "Search the web, gather relevant information, and get a clear answer with sources to keep exploring.",
    tag: "WEB SEARCH",
  },
  {
    icon: Code2,
    tone: "cyan",
    title: "Build with a coding partner",
    description: "Go from a technical question to a thoughtful explanation, useful code, or a fresh way forward.",
    tag: "CODING",
  },
  {
    icon: FileText,
    tone: "pink",
    title: "Make sense of documents",
    description: "Bring your PDFs into the conversation and find the details, summaries, and answers that matter.",
    tag: "PDF & RAG",
  },
  {
    icon: Presentation,
    tone: "amber",
    title: "Turn ideas into a brief",
    description: "Shape your thoughts into presentation-ready material without losing the point along the way.",
    tag: "PRESENTATIONS",
  },
  {
    icon: Eye,
    tone: "blue",
    title: "Ask about an image",
    description: "Explore what’s in an image, get a visual explanation, or add another perspective to your work.",
    tag: "VISION",
  },
  {
    icon: MessageSquareText,
    tone: "green",
    title: "Keep the conversation going",
    description: "Return to your chat history and build on earlier ideas, instead of starting from scratch.",
    tag: "CHAT HISTORY",
  },
];

const Features = () => (
  <section className="features-section section-pad" id="features">
    <div className="page-shell">
      <div className="section-heading section-heading--center">
        <span className="eyebrow">Made for momentum</span>
        <h2>A specialist for every<br /><span>kind of thinking.</span></h2>
        <p>Whether you’re exploring, building, or creating, the right AI workflow is part of the same workspace.</p>
      </div>
      <div className="feature-grid">
        {featureCards.map(({ icon: Icon, tone, title, description, tag }) => (
          <article className="feature-card" key={title}>
            <div className="feature-card-top">
              <span className={`feature-icon feature-icon--${tone}`}><Icon size={20} strokeWidth={1.8} /></span>
              <ArrowUpRight className="feature-arrow" size={17} />
            </div>
            <span className="feature-tag">{tag}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
