import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  Check,
  FileText,
  Globe2,
  Layers3,
  MessageSquareText,
  Network,
  Send,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const GetStartedLink = () => {
  const navigate = useNavigate();

  const handleClick = (event) => {
    event.preventDefault();
    navigate("/app");
  };

  return (
    <a className="button button--primary" href="/app" onClick={handleClick}>
      Get Started <ArrowRight size={17} />
    </a>
  );
};

const Hero = ({ heroArt }) => (
  <section className="hero-section" id="top">
    <div className="hero-glow hero-glow--purple" />
    <div className="hero-glow hero-glow--cyan" />
    <div className="hero-grid" />
    <div className="hero-layout page-shell">
      <div className="hero-copy">
        <div className="status-pill"><span className="status-dot" /> Your AI team, finally in sync</div>
        <h1>One workspace.<br />A whole team of <span>AI.</span></h1>
        <p className="hero-description">
          Meet the workspace where specialist AI agents work together on the things you actually need to get done.
        </p>
        <div className="hero-actions">
          <GetStartedLink />
          <a className="button button--quiet" href="#how-it-works"><span className="play-icon">▶</span> See how it works</a>
        </div>
        <div className="hero-proof">
          <div className="proof-avatars" aria-hidden="true">
            <span>✦</span><span>⌘</span><span>◈</span>
          </div>
          <p><strong>One prompt.</strong> The right workflow, right away.</p>
        </div>
      </div>

      <div className="hero-visual" aria-label="Preview of the AI workspace">
        <div className="hero-orbit hero-orbit--one" />
        <div className="hero-orbit hero-orbit--two" />
        <img className="hero-art" src={heroArt} alt="" />
        <div className="hero-window">
          <div className="window-topbar">
            <div className="window-dots"><i /><i /><i /></div>
            <span>mosaic workspace</span>
            <span className="window-topbar-icon"><Activity size={14} /></span>
          </div>
          <div className="hero-window-body">
            <div className="mini-sidebar">
              <span className="mini-logo"><Layers3 size={15} /></span>
              <span className="mini-sidebar-active"><MessageSquareText size={15} /></span>
              <span><Workflow size={15} /></span>
              <span><FileText size={15} /></span>
              <div className="mini-sidebar-bottom"><span>JD</span></div>
            </div>
            <div className="mini-chat">
              <div className="mini-chat-heading">
                <span>New conversation</span>
                <span className="mini-badge"><Sparkles size={11} /> Agent mode</span>
              </div>
              <div className="chat-bubble chat-bubble--user">
                Summarize the latest research on battery recycling and make a short brief.
              </div>
              <div className="agent-running"><span className="running-indicator" /> Orchestrating your request</div>
              <div className="agent-chips">
                <span><Globe2 size={12} /> Search</span>
                <span><FileText size={12} /> Research</span>
                <span className="agent-chip-more">+1</span>
              </div>
              <div className="chat-bubble chat-bubble--assistant">
                <div className="assistant-label"><span><Sparkles size={12} /></span> Your AI team</div>
                <span>Here’s a concise brief with the key findings, emerging methods, and sources to explore.</span>
                <div className="brief-preview">
                  <span className="brief-icon"><FileText size={14} /></span>
                  <span><strong>Battery recycling brief</strong><small>Research summary · 4 sources</small></span>
                  <ArrowDownRight size={14} />
                </div>
              </div>
              <div className="mini-composer"><span>Ask a follow-up...</span><span className="composer-send"><Send size={12} /></span></div>
            </div>
          </div>
        </div>
        <div className="floating-stat floating-stat--top"><span className="stat-icon stat-icon--purple"><Network size={15} /></span><span><strong>3 agents</strong><small>working together</small></span><i className="stat-pulse" /></div>
        <div className="floating-stat floating-stat--bottom"><span className="stat-icon stat-icon--cyan"><Check size={15} /></span><span><strong>Brief ready</strong><small>with sources</small></span></div>
      </div>
    </div>
    <a className="scroll-cue" href="#product"><span /> Scroll to explore</a>
  </section>
);

export default Hero;
