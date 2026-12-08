import { ArrowUpRight, ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is a multi-agent AI workspace?",
    answer: "It’s a place where AI workflows with different strengths can help with different kinds of requests. Instead of choosing a separate tool for every task, you can start a conversation and let the platform route your request to a relevant specialist workflow.",
  },
  {
    question: "What can I use Mosaic for?",
    answer: "The platform supports general AI chat, web search, coding help, PDF and document workflows, presentation generation, and image analysis. You can also return to your conversations and continue from where you left off.",
  },
  {
    question: "Do I need to know which agent to choose?",
    answer: "No. The platform is designed to route requests to an appropriate workflow. Just describe what you’re trying to do in your own words.",
  },
  {
    question: "Can I work with my own documents?",
    answer: "PDF workflows let you bring documents into the experience for summaries and document-based questions. Supported file types and limits may depend on the current workspace configuration.",
  },
];

const FAQ = () => (
  <section className="faq-section section-pad" id="faq">
    <div className="page-shell faq-layout">
      <div className="faq-intro">
        <span className="eyebrow">Good questions</span>
        <h2>A little more<br /><span>clarity.</span></h2>
        <p>Still curious? Here are a few things people often ask before they get started.</p>
        <a className="text-link" href="mailto:hello@multiagent.ai">Get in touch <ArrowUpRight size={15} /></a>
      </div>
      <div className="faq-list">
        {faqs.map(({ question, answer }, index) => (
          <details className="faq-item" key={question} open={index === 0}>
            <summary><span>{question}</span><ChevronDown size={17} /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQ;
