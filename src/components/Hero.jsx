import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { doctorProfile, pillars } from "../data/doctorData";
import { FadeUp, smoothEase } from "./MotionPrimitives";

export default function Hero() {
  return (
    <>
      <section id="inicio" className="hero">
        {/* Delicate Botanical Watermark matching Dra. Elizabeth's folder */}
        <svg
          className="hero__botanical"
          viewBox="0 0 500 900"
          fill="none"
          stroke="#7a9682"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M 380,0 C 350,180 420,340 340,520 C 270,680 390,820 330,900" opacity="0.5" />
          <path d="M 365,120 Q 420,90 440,130 Q 390,150 365,120 Z" fill="#7a9682" fillOpacity="0.08" />
          <path d="M 360,220 Q 300,200 280,240 Q 330,260 360,220 Z" fill="#7a9682" fillOpacity="0.08" />
          <path d="M 390,340 Q 460,310 480,360 Q 430,380 390,340 Z" fill="#7a9682" fillOpacity="0.08" />
          <path d="M 360,450 Q 290,420 270,470 Q 320,490 360,450 Z" fill="#7a9682" fillOpacity="0.08" />
          <path d="M 320,620 Q 380,580 410,630 Q 360,660 320,620 Z" fill="#7a9682" fillOpacity="0.08" />
        </svg>

        <div className="container hero__grid">
          <div className="hero__content">
            <motion.div
              className="hero__badge-row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: smoothEase }}
            >
              <span className="hero__pill">
                <Sparkles size={13} />
                {doctorProfile.title}
              </span>
              <span className="hero__pill hero__pill--outline">
                {doctorProfile.crm}
              </span>
            </motion.div>

            <motion.h1
              className="hero__title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: smoothEase }}
            >
              Ciência, acolhimento e <em>precisão</em> para sua fertilidade.
            </motion.h1>

            <motion.p
              className="hero__subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: smoothEase }}
            >
              {doctorProfile.subTagline} Acompanhamento especializado em
              Reprodução Humana, Endometriose, SOP e Planejamento Reprodutivo.
            </motion.p>

            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: smoothEase }}
            >
              <a href="#locais" className="btn-primary">
                Agendar Consulta
                <ArrowRight size={17} />
              </a>
              <a href="#especialidades" className="btn-secondary">
                Conhecer Especialidades
              </a>
            </motion.div>

            <motion.div
              className="hero__trust"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.34, ease: smoothEase }}
            >
              <div className="hero__trust-item">
                <strong>3 Unidades</strong>
                <span>Parnamirim, Graças e Pina (Recife)</span>
              </div>
              <div className="hero__trust-item">
                <strong>Teleconsulta</strong>
                <span>Atendimento para todo o Brasil</span>
              </div>
              <div className="hero__trust-item">
                <strong>Cuidado Integral</strong>
                <span>Da prevenção à alta complexidade</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: smoothEase }}
          >
            <div className="hero__photo-backdrop" aria-hidden="true" />
            <motion.img
              src="/images/foto-elizabeth-cutout.png"
              alt="Dra. Elizabeth Araújo — Ginecologia e Reprodução Humana"
              className="hero__photo"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </section>

      {/* 3 Pillars Strip */}
      <section className="pillars" aria-label="Pilares do atendimento">
        <div className="container pillars__grid">
          {pillars.map((pillar, index) => (
            <FadeUp key={pillar.number} delay={index * 0.1} className="grid-card-wrap">
              <div className="pillar-card">
                <div className="pillar-card__num">{pillar.number}</div>
                <h2 className="pillar-card__title">{pillar.title}</h2>
                <p className="pillar-card__desc">{pillar.description}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>
    </>
  );
}
