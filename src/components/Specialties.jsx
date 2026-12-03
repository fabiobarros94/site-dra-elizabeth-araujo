import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { specialties, doctorProfile } from "../data/doctorData";
import { FadeUp, smoothEase } from "./MotionPrimitives";

const categories = ["Todas", "Reprodução Humana", "Ginecologia Clínica"];

export default function Specialties() {
  const [activeTab, setActiveTab] = useState("Todas");

  const filtered =
    activeTab === "Todas"
      ? specialties
      : specialties.filter((item) => item.category === activeTab);

  return (
    <section id="especialidades" className="specialties">
      <div className="container">
        <FadeUp className="section-header-center">
          <span className="section-badge">Áreas de Atuação e Tratamentos</span>
          <h2 className="editorial-heading">
            Cuidado especializado em cada etapa da <em>vida da mulher</em>
          </h2>
          <p>
            Do planejamento reprodutivo e tratamentos de fertilidade ao cuidado
            ginecológico completo, com condutas baseadas em ciência e empatia.
          </p>
        </FadeUp>

        <div className="tabs" role="tablist" aria-label="Filtrar especialidades">
          {categories.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                className={`tab-btn ${isActive ? "tab-btn--active" : ""}`}
                onClick={() => setActiveTab(cat)}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSpecTab"
                    className="tab-btn__pill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        <motion.div layout className="specialties__grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: smoothEase,
                }}
                className="spec-card"
              >
                <div>
                  <div className="spec-card__top-row">
                    <span className="spec-card__monogram">
                      {doctorProfile.monogram}
                    </span>
                    <span className="spec-card__tag">{item.category}</span>
                  </div>
                  <h3 className="spec-card__title">{item.title}</h3>
                  <p className="spec-card__subtitle">{item.subtitle}</p>
                  <p className="spec-card__desc">{item.description}</p>
                </div>

                <ul className="spec-card__list">
                  {item.highlights.map((h) => (
                    <li key={h}>
                      <CheckCircle2 size={15} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
