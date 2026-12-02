import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";

function WebsiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const navigation = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Projects", path: "/projects" },
    { label: "Experience", path: "/experience" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          GV<span>.</span>
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`navigation ${menuOpen ? "navigation-open" : ""}`}>
          {navigation.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={location.pathname === item.path ? "active-link" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          <Link
            className="nav-contact"
            to="/contact"
            onClick={() => setMenuOpen(false)}
          >
            Let's connect <ArrowUpRight size={15} />
          </Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>

      <footer className="site-footer">
        <Link to="/" className="brand footer-brand">
          GV<span>.</span>
        </Link>

        <p>Thoughtfully building what comes next.</p>

        <div className="footer-bottom">
          <span className="footer-quote">
            Still becoming. Still believing. Still building.
          </span>

          <span className="footer-signature">Gretta Varria</span>
        </div>
      </footer>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <WebsiteLayout />
    </BrowserRouter>
  );
}

export default App;
