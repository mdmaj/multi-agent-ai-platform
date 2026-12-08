import { ArrowRight, MessageSquareText, Network, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquareText,
    title: "Tell us what’s on your mind",
    description: "Ask naturally. Share a question, a task, a document, or that idea you want to explore.",
  },
  {
    number: "02",
    icon: Network,
    title: "The right agents get to work",
    description: "Your request is routed to a specialist workflow—so research, coding, and documents get the right focus.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Move forward with the result",
    description: "Get a useful answer or generated artifact, then keep refining it in the same conversation.",
  },
];

const HowItWorks = () => (
  <section className="steps-section section-pad" id="how-it-works">
    <div className="page-shell">
      <div className="section-heading section-heading--center">
        <span className="eyebrow">Simple by design</span>
        <h2>From “I wonder” to<br /><span>“that’s done.”</span></h2>
        <p>A thoughtful flow that keeps the complex orchestration behind the scenes.</p>
      </div>
      <div className="steps-grid">
        {steps.map(({ number, icon: Icon, title, description }, index) => (
          <article className="step-card" key={number}>
            <div className="step-top"><span className="step-number">{number}</span><span className="step-icon"><Icon size={20} /></span></div>
            {index < steps.length - 1 && <span className="step-connector" aria-hidden="true"><ArrowRight size={14} /></span>}
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
