import { ArrowRight, Check, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const FinalCTA = () => {
  const navigate = useNavigate();

  const handleTryWorkspace = (event) => {
    event.preventDefault();
    navigate("/app");
  };

  return (
    <section className="final-cta-section" id="get-started">
      <div className="cta-glow" />
      <div className="page-shell cta-inner">
        <span className="cta-sparkle"><Sparkles size={17} /></span>
        <span className="eyebrow">Your next idea is waiting</span>
        <h2>Make room for<br />more <span>possibility.</span></h2>
        <p>One workspace. A whole team of AI. See what you can make happen.</p>
        <a className="button button--primary button--cta" href="/app" onClick={handleTryWorkspace}>
          Try Workspace <ArrowRight size={17} />
        </a>
        <span className="cta-note"><Check size={13} /> Built for curious minds and big to-do lists</span>
      </div>
    </section>
  );
};

export default FinalCTA;
