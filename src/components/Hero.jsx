import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { doctorProfile, conceptSection } from "../data/doctorData";
import { FadeUp, SlideIn, smoothEase } from "./MotionPrimitives";

export default function Hero() {
  return (
    <>
      {/* 1. HERO (Reference Two-Layer Editorial Photo + Double Gold Border) */}
      <section id="inicio" className="hero">
        {/* Delicate Botanical Watermark */}
        <svg
          className="hero__botanical"
          viewBox="0 0 440 800"
          fill="none"
          stroke="#7a9682"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M 100,0 C 130,180 60,340 140,520 C 210,680 90,820 150,900" opacity="0.5" />
          <path d="M 115,120 Q 60,90 40,130 Q 90,150 115,120 Z" fill="#7a9682" fillOpacity="0.08" />
          <path d="M 120,220 Q 180,200 200,240 Q 150,260 120,220 Z" fill="#7a9682" fillOpacity="0.08" />
          <path d="M 90,340 Q 20,310 0,360 Q 50,380 90,340 Z" fill="#7a9682" fillOpacity="0.08" />
          <path d="M 120,450 Q 190,420 210,470 Q 160,490 120,450 Z" fill="#7a9682" fillOpacity="0.08" />
        </svg>

        <div className="container hero__grid">
          <div className="hero__content">
            <motion.div
              className="hero__logo-lockup"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: smoothEase }}
            >
              <span className="hero__logo-circle">{doctorProfile.monogram}</span>
              <div className="hero__logo-text">
                <strong>{doctorProfile.shortName}</strong>
                <span>{doctorProfile.title} · {doctorProfile.crm}</span>
              </div>
            </motion.div>

            <motion.p
              className="hero__eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: smoothEase }}
            >
              Cuidado reprodutivo e ginecológico pensado para cada fase da vida.
            </motion.p>

            <motion.h1
              className="hero__title"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: smoothEase }}
            >
              Ciência, acolhimento e <em>precisão</em> para sua fertilidade.
            </motion.h1>

            <motion.p
              className="hero__desc"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: smoothEase }}
            >
              {doctorProfile.subTagline} Atendimento especializado em Reprodução
              Humana, Endometriose, SOP e Planejamento Reprodutivo.
            </motion.p>

            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: smoothEase }}
            >
              <a href="#locais" className="cta-pill">
                Quero agendar minha avaliação
                <span className="cta-pill__circle">
                  <ArrowUpRight size={17} />
                </span>
              </a>
            </motion.div>
          </div>

          {/* Two-Layer Photo Composition (Foreground cutout + Background editorial portrait) */}
          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: smoothEase }}
          >
            <div className="hero__bg-layer">
              <img
                src="/images/studio/hero-bg-verde.webp"
                alt="Dra. Elizabeth Araújo — Retrato editorial"
                width="900"
                height="1350"
                decoding="async"
                fetchPriority="high"
              />
              <div className="hero__bg-tint" aria-hidden="true" />
              <span className="hero__vertical-mark" aria-hidden="true">
                ELIZABETH ARAÚJO
              </span>
            </div>

            <img
              src="/images/foto-elizabeth-cutout.webp"
              alt="Dra. Elizabeth Araújo — Ginecologia e Reprodução Humana"
              className="hero__fg-photo"
              width="682"
              height="1024"
              decoding="async"
              fetchPriority="high"
            />
          </motion.div>
        </div>
      </section>

      {/* 2. CONCEITO ("CIÊNCIA E ACOLHIMENTO" on Deep Navy rounded container) */}
      <section id="conceito" className="concept-wrap">
        <div className="concept-card-shell">
          <SlideIn direction="left" className="concept__photo-box">
            <img
              src={conceptSection.image}
              alt="Dra. Elizabeth Araújo em atendimento acolhedor"
              width="900"
              height="1350"
              loading="lazy"
              decoding="async"
            />
            <div className="concept__pills">
              {conceptSection.pills.map((pill) => (
                <span key={pill} className="glass-pill">
                  <Sparkles size={14} />
                  {pill}
                </span>
              ))}
            </div>
          </SlideIn>

          <SlideIn direction="right" className="concept__cream-panel">
            <span className="section-badge">{conceptSection.badge}</span>
            <h2
              className="editorial-heading"
              style={{ margin: "18px 0 20px", fontSize: "clamp(1.85rem, 3vw, 2.55rem)" }}
            >
              {conceptSection.title}
            </h2>

            {conceptSection.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}

            <div style={{ marginTop: "24px" }}>
              <a href="#locais" className="cta-pill cta-pill--navy">
                Agendar minha avaliação
                <span className="cta-pill__circle">
                  <ArrowUpRight size={17} />
                </span>
              </a>
            </div>
          </SlideIn>
        </div>
      </section>
    </>
  );
}
