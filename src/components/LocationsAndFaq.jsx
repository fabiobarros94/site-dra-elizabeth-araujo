import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Video,
  MessageCircle,
  ExternalLink,
  ChevronDown,
  Mail,
} from "lucide-react";

function InstagramIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function YoutubeIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function FacebookIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}
import { locations, faqs, doctorProfile } from "../data/doctorData";
import { FadeUp, smoothEase } from "./MotionPrimitives";

function buildWhatsAppUrl(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export default function LocationsAndFaq() {
  const [openFaq, setOpenFaq] = useState(0);
  const [fabOpen, setFabOpen] = useState(false);

  return (
    <>
      {/* Locations Section */}
      <section id="locais" className="locations">
        <div className="container">
          <FadeUp className="section-header section-header--center">
            <span className="eyebrow eyebrow--navy">Agendamento & Unidades</span>
            <h2 className="section-heading">
              Locais de <em>atendimento</em>
            </h2>
            <p className="section-lead">
              Escolha a unidade de sua preferência em Recife ou agende sua
              Teleconsulta para atendimento online em todo o Brasil.
            </p>
          </FadeUp>

          <div className="locations__grid">
            {locations.map((loc, idx) => (
              <FadeUp key={loc.id} delay={idx * 0.08} className="grid-card-wrap">
                <article
                  className={`location-card ${
                    loc.isOnline ? "location-card--online" : ""
                  }`}
                >
                  <div>
                    <div className="location-card__top">
                      <span className="location-card__icon">
                        {loc.isOnline ? <Video size={22} /> : <MapPin size={22} />}
                      </span>
                      <span className="location-card__badge">{loc.badge}</span>
                    </div>

                    <h3 className="location-card__name">{loc.name}</h3>
                    <p className="location-card__neighborhood">
                      {loc.neighborhood}
                    </p>
                    <p className="location-card__address">{loc.address}</p>
                  </div>

                  <div className="location-card__actions">
                    <a
                      href={buildWhatsAppUrl(
                        loc.whatsappNumber,
                        loc.whatsappMessage
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp"
                    >
                      <MessageCircle size={17} />
                      {loc.phoneDisplay}
                    </a>

                    {loc.mapsUrl && (
                      <a
                        href={loc.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-map"
                      >
                        <ExternalLink size={15} />
                        Ver no Mapa
                      </a>
                    )}
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="duvidas" className="faq">
        <div className="container faq__wrap">
          <FadeUp className="section-header section-header--center">
            <span className="eyebrow eyebrow--navy">Tire suas Dúvidas</span>
            <h2 className="section-heading">
              Perguntas <em>frequentes</em>
            </h2>
          </FadeUp>

          <div className="faq__list">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <FadeUp key={item.question} delay={idx * 0.05}>
                  <div className="faq-item">
                    <button
                      type="button"
                      className="faq-item__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={20}
                        className={`faq-item__icon ${
                          isOpen ? "faq-item__icon--open" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: smoothEase }}
                          className="faq-item__content"
                        >
                          <p className="faq-item__answer">{item.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div>
              <div className="footer__brand">
                <span className="footer__monogram">
                  {doctorProfile.monogram}
                </span>
                <div>
                  <strong style={{ display: "block", fontSize: "1.15rem" }}>
                    {doctorProfile.name}
                  </strong>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: "rgba(255,255,255,0.68)",
                    }}
                  >
                    {doctorProfile.crm} · {doctorProfile.title}
                  </span>
                </div>
              </div>
              <p className="footer__desc">
                Cuidado médico especializado em Reprodução Humana, Fertilidade,
                Endometriose, SOP e Anticoncepção. Recife/PE e Teleconsulta.
              </p>
            </div>

            <div>
              <h3 className="footer__heading">Navegação</h3>
              <ul className="footer__links">
                <li>
                  <a href="#inicio">Início</a>
                </li>
                <li>
                  <a href="#especialidades">Especialidades</a>
                </li>
                <li>
                  <a href="#sobre">Sobre a Dra. Elizabeth</a>
                </li>
                <li>
                  <a href="#locais">Locais de Atendimento</a>
                </li>
                <li>
                  <a href="#duvidas">Dúvidas Frequentes</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer__heading">Canais & Redes</h3>
              <ul className="footer__links">
                <li>
                  <a
                    href={doctorProfile.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <InstagramIcon size={16} />
                    {doctorProfile.instagram.handle}
                  </a>
                </li>
                <li>
                  <a
                    href={doctorProfile.youtube.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <YoutubeIcon size={16} />
                    YouTube ({doctorProfile.youtube.handle})
                  </a>
                </li>
                <li>
                  <a
                    href={doctorProfile.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FacebookIcon size={16} />
                    Facebook
                  </a>
                </li>
                <li>
                  <a href={`mailto:${doctorProfile.email}`}>
                    <Mail size={16} />
                    {doctorProfile.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <span>
              © {new Date().getFullYear()} {doctorProfile.name}. Todos os
              direitos reservados.
            </span>
            <span>{doctorProfile.crm} · Recife – Pernambuco</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Selector */}
      <AnimatePresence>
        {fabOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.25, ease: smoothEase }}
            className="fab-menu"
          >
            <p className="fab-menu__title">Escolha a unidade:</p>
            <div className="fab-menu__list">
              {locations.map((loc) => (
                <a
                  key={loc.id}
                  href={buildWhatsAppUrl(
                    loc.whatsappNumber,
                    loc.whatsappMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fab-menu__item"
                  onClick={() => setFabOpen(false)}
                >
                  <span>{loc.name}</span>
                  <span style={{ color: "#16a34a" }}>{loc.phoneDisplay}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="fab-whatsapp"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setFabOpen((prev) => !prev)}
        aria-label="Agendar consulta pelo WhatsApp"
      >
        <MessageCircle size={20} />
        <span>Agendar</span>
      </motion.button>
    </>
  );
}
