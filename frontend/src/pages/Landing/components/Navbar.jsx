import { useState } from "react";
import {
  ArrowUpRight,
  Layers3,
  Menu,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const closeMenu = () => setMenuOpen(false);
  const handleLogin = (event) => {
    event.preventDefault();
    closeMenu();
    navigate("/app");
  };

  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Mosaic home">
          <span className="brand-mark"><Layers3 size={19} strokeWidth={2.2} /></span>
          <span>mosaic<span className="brand-period">.</span></span>
        </a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className={`nav-content${menuOpen ? " nav-content--open" : ""}`}>
          <div className="nav-links">
            <a href="#product" onClick={closeMenu}>Product</a>
            <a href="#features" onClick={closeMenu}>Features</a>
            <a href="#how-it-works" onClick={closeMenu}>How it works</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
          </div>
          <a className="button button--small button--outline nav-cta" href="/app" onClick={handleLogin}>
            Login <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
