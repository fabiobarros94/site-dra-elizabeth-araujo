import { GraduationCap, HeartHandshake, Microscope, ShieldCheck } from "lucide-react";
import { doctorProfile, journeySteps } from "../data/doctorData";
import { FadeUp, SlideIn } from "./MotionPrimitives";

const credentials = [
  { icon: Microscope, label: "Especialista em Reprodução Humana" },
  { icon: HeartHandshake, label: "Ginecologia Clínica Acolhedora" },
  { icon: GraduationCap, label: "Docência & Atualização Contínua" },
  { icon: ShieldCheck, label: "Atendimento Ético e Individualizado" },
];

export default function AboutAndJourney() {
  return (
    <>
      {/* About Section */}
      <section id="sobre" className="about">
        <div className="container about__grid">
          <SlideIn direction="left" className="about__image-wrap">
            <div className="about__image-frame">
              <img
                src="/images/foto-tratada.jpeg"
                alt="Dra. Elizabeth Araújo — Médica Ginecologista"
              />
            </div>
          </SlideIn>

          <SlideIn direction="right" className="about__text">
            <span className="eyebrow">Sobre a Especialista</span>
            <h2 className="section-heading" style={{ margin: "10px 0 20px" }}>
              {doctorProfile.name}: <em>ciência e sensibilidade</em> a serviço
              dos seus planos
            </h2>

            <p>
              Médica ginecologista com atuação dedicada à Reprodução Humana,
              Endometriose, Síndrome dos Ovários Policísticos (SOP) e
              Anticoncepção, a Dra. Elizabeth Araújo une rigor científico e
              escuta genuína para transformar consultas médicas em momentos de
              clareza e acolhimento.
            </p>
            <p>
              Acredita que cada mulher e cada casal merecem um plano de cuidado
              construído com transparência — respeitando o tempo, a história e
              os sonhos de quem busca cuidar da própria saúde ou realizar o
              projeto da maternidade.
            </p>

            <div className="about__highlights">
              {credentials.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="about__highlight-item">
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>

            <a href="#locais" className="btn-primary">
              Agendar Atendimento
            </a>
          </SlideIn>
        </div>
      </section>

      {/* Journey Section */}
      <section id="jornada" className="journey">
        <div className="container">
          <FadeUp className="section-header section-header--center">
            <span className="eyebrow">Como Funciona</span>
            <h2 className="section-heading">
              Sua jornada de cuidado, <em>passo a passo</em>
            </h2>
            <p className="section-lead">
              Um processo estruturado para que você se sinta segura, informada e
              amparada desde o primeiro contato.
            </p>
          </FadeUp>

          <div className="journey__grid">
            {journeySteps.map((step, index) => (
              <FadeUp key={step.step} delay={index * 0.1} className="grid-card-wrap">
                <div className="journey-step">
                  <span className="journey-step__num">{step.step}</span>
                  <h3 className="journey-step__title">{step.title}</h3>
                  <p className="journey-step__text">{step.text}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
