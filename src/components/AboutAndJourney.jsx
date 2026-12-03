import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import {
  consultationSteps,
  doctorProfile,
  galleryPhotos,
} from "../data/doctorData";
import { FadeUp, SlideIn, smoothEase } from "./MotionPrimitives";

export default function AboutAndJourney() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <>
      {/* 4. DIFERENCIAIS ("O que esperar da sua consulta" on Deep Navy) */}
      <section id="diferenciais" className="differentials">
        <div className="differentials__grid">
          <div className="differentials__left">
            <FadeUp>
              <span className="section-badge">Diferenciais</span>
              <h2
                className="editorial-heading editorial-heading--light"
                style={{ marginTop: "18px" }}
              >
                O que esperar da <em>sua consulta</em>
              </h2>
              <p className="differentials__lead">
                Cada encontro foi pensado para oferecer clareza, acolhimento e
                segurança desde o primeiro momento — sem pressa e com atenção
                integral à sua história.
              </p>
            </FadeUp>
          </div>

          <div className="differentials__cards">
            {consultationSteps.map((item, idx) => (
              <FadeUp key={item.number} delay={idx * 0.1}>
                <div className="diff-card">
                  <span className="diff-card__num">{item.number}</span>
                  <div>
                    <h3 className="diff-card__title">{item.title}</h3>
                    <p className="diff-card__desc">{item.description}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONHEÇA A DRA. ELIZABETH ARAÚJO */}
      <section id="sobre" className="about">
        <div className="container">
          <div className="about__grid">
            <SlideIn direction="left">
              <div className="about__photo-frame">
                <img
                  src="/images/studio/sobre-consultorio.webp"
                  alt="Dra. Elizabeth Araújo no consultório"
                  width="900"
                  height="1350"
                  loading="lazy"
                  decoding="async"
                />
                <div className="concept__pills">
                  <span className="glass-pill">
                    <Sparkles size={14} />
                    Ginecologia e Reprodução Humana
                  </span>
                  <span className="glass-pill">
                    <Sparkles size={14} />
                    Atendimento em Recife e Teleconsulta
                  </span>
                </div>
              </div>
            </SlideIn>

            <SlideIn direction="right" className="about__bio-card">
              <h2 className="editorial-heading">
                Conheça a <em>{doctorProfile.name}</em>
              </h2>

              <span className="about__crm-strip">
                Ginecologista • Reprodução Humana • {doctorProfile.crm}
              </span>

              <p>
                Médica ginecologista com atuação dedicada à Reprodução Humana,
                Fertilidade, Endometriose, Síndrome dos Ovários Policísticos
                (SOP) e Anticoncepção, a Dra. Elizabeth Araújo une rigor
                científico e escuta genuína em cada atendimento.
              </p>
              <p>
                Com presença clínica em centros de referência em Recife e
                atuação também na docência médica, acredita que informação clara
                e acolhimento humano caminham juntos para decisões mais tranquilas
                e seguras.
              </p>
              <p>
                Seu propósito é acompanhar mulheres e casais com transparência,
                sensibilidade e medicina baseada em evidências — respeitando o
                tempo e os planos de cada paciente.
              </p>
            </SlideIn>
          </div>

          <div className="gold-divider" aria-hidden="true" />
        </div>
      </section>

      {/* 6. GALERIA EDITORIAL (New Studio Photos) */}
      <section id="galeria" className="gallery">
        <div className="container">
          <FadeUp className="section-header-center">
            <span className="section-badge section-badge--outline">
              Cuidado em Detalhes
            </span>
            <h2 className="editorial-heading">
              Um atendimento pensado para <em>acolher você</em>
            </h2>
            <p>
              Conheça um pouco mais do ambiente e da dedicação por trás de cada
              consulta presencial ou online.
            </p>
          </FadeUp>

          <div className="gallery__grid">
            {galleryPhotos.map((photo) => (
              <div
                key={photo.src}
                className="gallery-item"
                onClick={() => setSelectedPhoto(photo)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setSelectedPhoto(photo);
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width="900"
                  height="1350"
                  loading="lazy"
                  decoding="async"
                />
                <span className="gallery-item__caption">{photo.caption}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: smoothEase }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox-close"
                aria-label="Fechar foto"
                onClick={() => setSelectedPhoto(null)}
              >
                <X size={20} />
              </button>
              <img src={selectedPhoto.src} alt={selectedPhoto.alt} />
              <p
                style={{
                  padding: "14px 20px",
                  fontSize: "0.92rem",
                  fontWeight: 600,
                  color: "var(--ea-navy-900)",
                  textAlign: "center",
                }}
              >
                {selectedPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
