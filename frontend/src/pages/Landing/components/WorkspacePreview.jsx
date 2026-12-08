import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Globe2,
  Layers3,
  MessageSquareText,
  Network,
  Search,
  Send,
  Sparkles,
  Workflow,
} from "lucide-react";

const WorkspacePreview = () => (
  <section className="workspace-section section-pad" id="workspace">
    <div className="page-shell workspace-layout">
      <div className="workspace-copy">
        <span className="eyebrow">One workspace, many minds</span>
        <h2>Everything clicks<br />into <span>one flow.</span></h2>
        <p>Chat, specialist workflows, and generated work live side by side. Keep the context, follow the process, and pick up right where you left off.</p>
        <ul className="workspace-checks">
          <li><span><Check size={13} /></span>One place for conversations and ideas</li>
          <li><span><Check size={13} /></span>Purpose-built workflows, ready when needed</li>
          <li><span><Check size={13} /></span>Useful outputs you can keep building on</li>
        </ul>
        <a className="text-link" href="#get-started">Take a closer look <ArrowRight size={16} /></a>
      </div>
      <div className="workspace-mock">
        <div className="workspace-mock-glow" />
        <div className="app-window">
          <aside className="app-sidebar">
            <div className="app-side-brand"><span className="brand-mark"><Layers3 size={15} /></span><strong>mosaic</strong></div>
            <button type="button" className="new-chat-button"><span>＋</span> New chat</button>
            <span className="sidebar-label">YOUR WORKSPACE</span>
            <div className="side-nav-item side-nav-item--active"><MessageSquareText size={14} /> Conversations</div>
            <div className="side-nav-item"><Workflow size={14} /> Agent workflows</div>
            <span className="sidebar-label sidebar-label--recent">RECENT</span>
            <div className="recent-item"><span className="recent-dot recent-dot--purple" /> Market research</div>
            <div className="recent-item"><span className="recent-dot recent-dot--cyan" /> Project brainstorm</div>
            <div className="recent-item"><span className="recent-dot recent-dot--pink" /> PDF summary</div>
            <div className="app-profile"><span className="profile-avatar">JD</span><span><strong>Jordan Davis</strong><small>Personal workspace</small></span><span className="profile-dots">···</span></div>
          </aside>
          <div className="app-main">
            <div className="app-toolbar"><span>Market research</span><span className="toolbar-share"><ArrowUpRight size={12} /> Share</span></div>
            <div className="app-conversation">
              <div className="app-date">TODAY, 10:42 AM</div>
              <div className="app-user-message">I’m exploring sustainable packaging. What should I know before I start?</div>
              <div className="app-agent-status"><span className="status-dot" /> Your request is in good hands</div>
              <div className="app-agent-pills"><span><Search size={11} /> Search agent</span><span><Bot size={11} /> Research agent</span></div>
              <div className="app-response">
                <div className="response-title"><span><Sparkles size={12} /></span> A good place to start</div>
                <p>Sustainable packaging is a balance of material, product protection, and what happens after use. Here are three useful starting points:</p>
                <div className="response-list"><span>01</span> Match the material to your product<span className="response-line" /><span>02</span> Consider reuse and end-of-life<span className="response-line" /><span>03</span> Check what local systems can process</div>
                <div className="response-sources"><Globe2 size={11} /> Sources included <span>·</span> Research summary</div>
              </div>
              <div className="app-input"><span>Ask a follow-up question...</span><span className="input-send"><Send size={12} /></span></div>
            </div>
          </div>
        </div>
        <div className="workspace-float workspace-float--agents"><span className="float-agent-icon"><Network size={14} /></span><span><strong>Agent workflow</strong><small>2 specialists collaborated</small></span><span className="float-check"><Check size={12} /></span></div>
      </div>
    </div>
  </section>
);

export default WorkspacePreview;
