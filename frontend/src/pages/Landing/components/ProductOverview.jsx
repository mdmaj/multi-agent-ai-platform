import { ArrowRight, MessageSquareText, Network, Sparkles } from "lucide-react";

const ProductOverview = () => (
  <section className="product-section section-pad" id="product">
    <div className="page-shell">
      <div className="section-heading section-heading--center">
        <span className="eyebrow">A new way to work</span>
        <h2>Not another chatbot.<br /><span>Your AI team.</span></h2>
        <p>Mosaic brings specialized AI workflows together in one calm, capable workspace—so you can move from a question to useful work.</p>
      </div>
      <div className="overview-strip">
        <div className="overview-item">
          <span className="overview-icon overview-icon--purple"><MessageSquareText size={19} /></span>
          <span><strong>One conversation</strong><small>Start with what you need</small></span>
        </div>
        <ArrowRight className="overview-arrow" size={18} />
        <div className="overview-item">
          <span className="overview-icon overview-icon--cyan"><Network size={19} /></span>
          <span><strong>Specialist workflows</strong><small>The right agents step in</small></span>
        </div>
        <ArrowRight className="overview-arrow" size={18} />
        <div className="overview-item">
          <span className="overview-icon overview-icon--pink"><Sparkles size={19} /></span>
          <span><strong>Work you can use</strong><small>Answers, insights, and artifacts</small></span>
        </div>
      </div>
    </div>
  </section>
);

export default ProductOverview;
