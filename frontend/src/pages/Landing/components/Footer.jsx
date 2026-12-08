import { ArrowUpRight, Layers3 } from "lucide-react";

const Footer = () => (
  <footer className="site-footer">
    <div className="page-shell footer-main">
      <div className="footer-brand-block">
        <a className="brand" href="#top">
          <span className="brand-mark"><Layers3 size={19} strokeWidth={2.2} /></span>
          <span>mosaic<span className="brand-period">.</span></span>
        </a>
        <p>A little more clarity.<br />A lot more possibility.</p>
      </div>
      <div className="footer-links">
        <div><span className="footer-label">EXPLORE</span><a href="#product">Product</a><a href="#features">Features</a><a href="#workspace">Workspace</a></div>
        <div><span className="footer-label">LEARN</span><a href="#how-it-works">How it works</a><a href="#faq">FAQ</a><a href="mailto:hello@multiagent.ai">Contact</a></div>
      </div>
      <a className="back-to-top" href="#top" aria-label="Back to top"><ArrowUpRight size={17} /></a>
    </div>
    <div className="page-shell footer-bottom">
      <span>© {new Date().getFullYear()} Mosaic AI. Built for what’s next.</span>
      <span className="footer-made"><span /> Thoughtfully made for humans and AI</span>
    </div>
  </footer>
);

export default Footer;
