import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { doctorProfile } from "../data/doctorData";
import { smoothEase } from "./MotionPrimitives";

const navLinks = [
  { label: "Conceito", href: "#conceito" },
  { label: "Tratamentos", href: "#especialidades" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Sobre", href: "#sobre" },
  { label: "Galeria", href: "#galeria" },
  { label: "Locais", href: "#locais" },
  { label: "Dúvidas", href: "#duvidas" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <div className="container navbar__inner">
          <a href="#inicio" className="navbar__brand">
            <span className="navbar__monogram">{doctorProfile.monogram}</span>
            <span className="navbar__brand-text">
              <span className="navbar__name">{doctorProfile.name}</span>
              <span className="navbar__crm">{doctorProfile.crm}</span>
            </span>
          </a>

          <nav aria-label="Navegação principal">
            <ul className="navbar__links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="navbar__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#locais" className="cta-pill navbar__cta" style={{ padding: "6px 6px 6px 18px", fontSize: "0.78rem" }}>
            Agendar
            <span className="cta-pill__circle" style={{ width: 30, height: 30 }}>
              <ArrowUpRight size={15} />
            </span>
          </a>

          <button
            className="navbar__mobile-btn"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: smoothEase }}
              style={{
                background: "rgba(243, 246, 243, 0.98)",
                borderBottom: "1px solid rgba(212, 175, 122, 0.35)",
                overflow: "hidden",
              }}
            >
              <div
                className="container"
                style={{
                  padding: "16px 24px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      padding: "10px 4px",
                      fontSize: "1.02rem",
                      fontWeight: 600,
                      borderBottom: "1px solid rgba(212, 175, 122, 0.2)",
                    }}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#locais"
                  onClick={() => setMobileOpen(false)}
                  className="cta-pill"
                  style={{ marginTop: "8px", justifyContent: "space-between" }}
                >
                  Agendar Consulta
                  <span className="cta-pill__circle">
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
