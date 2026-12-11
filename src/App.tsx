import { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import { NavLink, Outlet } from "react-router";
import bg_light from "./assets/layered-peaks-haikei(2).svg";
import bg_dark from "./assets/layered-peaks-haikei(1).svg";
import Modal from "./components/Modal/Modal";
import Seo from "./components/Seo/Seo";
import { AnimatePresence } from "motion/react";
import { Github, Linkedin, Mail, Moon, Sun } from "lucide-react";

function App() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("che-theme") : null;
    if (stored === "light" || stored === "dark") return stored;
    return typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (theme === "light" || theme === "dark") localStorage.setItem("che-theme", theme);
  }, [theme]);

  const openModal = () => {
    setModalOpen(true);
  };
  const closeModal = () => setModalOpen(false);

  return (
    <div
      className="app-background"
      style={{
        backgroundImage: `url("${theme === "light" ? bg_light : bg_dark}")`,
      }}
    >
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div data-theme={theme} id="container">
        <Header theme={theme} setTheme={setTheme} openModal={openModal} />

        <main id="main-content">
          <AnimatePresence>
            {modalOpen && (
              <Modal closeModal={closeModal}>
                <div className="modal-content">
                  <span className="modal-brand">Menu</span>
                  <ul className="nav-container-modal" aria-label="Mobile navigation">
                    <li>
                      <NavLink to={"/"} end onClick={closeModal}>
                        Home
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to={"projects"} onClick={closeModal}>
                        Projects
                      </NavLink>
                    </li>
                    <li>
                      <button id="theme-toggle-modal" onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}>
                        {theme === "dark" ? <Sun className="theme-toggle" /> : <Moon className="theme-toggle" />}
                        {theme === "dark" ? "Light mode" : "Dark mode"}
                      </button>
                    </li>
                  </ul>
                  <a className="modal-contact" href="mailto:chephoto@rocketmail.com">
                    chephoto@rocketmail.com
                  </a>
                </div>
              </Modal>
            )}
          </AnimatePresence>
          <Outlet />
        </main>

        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Che Overmeyer</span>
          <span className="mono">REACT · TYPESCRIPT · TAILWIND</span>
          <nav aria-label="Contact links" style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <a href="mailto:chephoto@rocketmail.com" aria-label="Email Che Overmeyer">
              <Mail size={17} />
            </a>
            <a href="https://github.com/Cheplusplus" target="_blank" rel="me noopener noreferrer" aria-label="Che Overmeyer on GitHub">
              <Github size={17} />
            </a>
            <a href="https://www.linkedin.com/in/che-overmeyer-1632a394/" target="_blank" rel="me noopener noreferrer" aria-label="Che Overmeyer on LinkedIn">
              <Linkedin size={17} />
            </a>
          </nav>
        </footer>
      </div>
      <Seo />
    </div>
  );
}

export default App;
