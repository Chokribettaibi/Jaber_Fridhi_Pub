import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpLeft,
  Check,
  Sparkles,
  Clock3,
  ShieldCheck,
  Layers3,
} from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../components/ui/SectionHeading";
import ServiceCard from "../components/ui/ServiceCard";
import { services } from "../data/services";
import suit from "../assets/images/profile.jpeg";
import portrait from "../assets/images/IMG-20261018-WA0001.jpg";
const frenchServices = {
  printing: ["Photocopie et impression", "Des solutions rapides et précises pour vos documents."],
  binding: ["Reliure et couverture", "Une finition soignée pour vos recherches et livres."],
  school: ["Recherches et projets scolaires", "Nous organisons vos idées dans un dossier clair et prêt."],
  jobs: ["Candidatures professionnelles", "Un dossier professionnel qui vous présente au mieux."],
  digital: ["Services numériques et informatiques", "Une aide pratique pour vos besoins numériques."],
  office: ["Services bureautiques", "Tous vos services administratifs au même endroit."],
};
export default function Home() {
  const [isFrench, setIsFrench] = useState(false);
  const copy = isFrench ? {
    kicker: "Des services réalisés en toute confiance",
    title: <>Tout ce qu’il vous faut<br /><em>au même endroit.</em></>,
    intro: "L’espace Jaber Fridhi propose des services informatiques, numériques et bureautiques avec professionnalisme et précision.",
    services: "Découvrir nos services", contact: "Nous contacter", note: "Un service proche de vous à Foussana, Kasserine",
    glance: "Nos services en bref", more: "Découvrir la suite", serviceEyebrow: "Nos services",
    serviceTitle: <>Nous transformons vos besoins<br /><span>en solutions claires et organisées.</span></>,
    serviceText: "Du premier document au dossier finalisé, trouvez l’aide dont vous avez besoin.",
    allServices: "Voir tous les services", why: "Pourquoi nous ?", trustTitle: <>Un travail bien fait<br />commence par <span>l’attention.</span></>,
    trustText: "Votre besoin passe en premier. Nous soignons chaque détail pour vous remettre un travail à la hauteur.",
    story: "Découvrir notre histoire", quality: "Qualité fiable", qualityText: "Le souci du détail dans chaque service",
    timely: "Dans les délais", timelyText: "Rapidité sans compromis sur la qualité", variety: "Des services variés", varietyText: "Plusieurs services au même endroit",
    professional: "Un accueil professionnel", professionalText: "Clarté et respect à chaque étape", trust: "La confiance se construit", every: "à chaque échange",
    about: "À propos", aboutTitle: <>Un espace pour réaliser<br /><span>vos projets en confiance.</span></>,
    aboutText: "L’espace Jaber Fridhi propose des services informatiques, numériques et bureautiques pour les élèves, étudiants, chercheurs et personnes en recherche d’emploi.",
    check1: "Un service clair dès le début", check2: "Une attention portée à votre dossier", check3: "Une aide proche et professionnelle", know: "En savoir plus sur nous",
    haveRequest: "Vous avez une demande ?", ready: <>Prêts à vous aider<br /><span>pour la prochaine étape.</span></>, now: "Contactez-nous maintenant",
    explore: "Découvrir", lang: "العربية",
  } : {
    kicker: "خدمات تُنجز بثقة", title: <>كل ما تحتاجه<br /><em>في مكان واحد.</em></>,
    intro: "فضاء جابر فريضي للخدمات الإعلامية — نرافقك لإنجاز وثائقك وأعمالك الرقمية والمكتبية بكل احترافية ودقة.",
    services: "اكتشف خدماتنا", contact: "تواصل معنا", note: "خدمة قريبة منك في فوسانة، القصرين",
    glance: "خدماتنا في لمحة", more: "اكتشف المزيد", serviceEyebrow: "خدماتنا",
    serviceTitle: <>نحوّل احتياجاتك إلى<br /><span>حلول واضحة ومنظمة.</span></>,
    serviceText: "من الوثيقة الأولى إلى الملف الجاهز، تجد لدينا المساعدة التي تبحث عنها.",
    allServices: "شاهد جميع الخدمات", why: "لماذا نحن؟", trustTitle: <>الإنجاز الجيد<br />يبدأ من <span>الاهتمام.</span></>,
    trustText: "نضع احتياجك في المقدمة، ونعتني بكل تفصيل حتى تستلم عملك بالشكل الذي يليق بك.",
    story: "اكتشف قصتنا", quality: "جودة موثوقة", qualityText: "عناية بالتفاصيل في كل خدمة", timely: "إنجاز في الوقت", timelyText: "سرعة دون التفريط في الجودة",
    variety: "تنوع عملي", varietyText: "خدمات متعددة تحت سقف واحد", professional: "تعامل احترافي", professionalText: "وضوح واحترام في كل خطوة",
    trust: "نبني الثقة", every: "بكل تعامل", about: "من نحن", aboutTitle: <>مساحتك لإنجاز<br /><span>أعمالك بثقة.</span></>,
    aboutText: "فضاء جابر فريضي للخدمات الإعلامية هو فضاء عملي يقدّم خدمات إعلامية ورقمية ومكتبية تساعد التلاميذ والطلبة والباحثين والباحثين عن العمل على إنجاز احتياجاتهم اليومية.",
    check1: "وضوح في الخدمة من البداية", check2: "اهتمام حقيقي بتفاصيل ملفك", check3: "مساعدة قريبة وبأسلوب مهني", know: "تعرّف علينا أكثر",
    haveRequest: "هل لديك طلب؟", ready: <>جاهزون لمساعدتك<br /><span>في خطوتك القادمة.</span></>, now: "تواصل معنا الآن", explore: "اكتشف", lang: "Français",
  };
  return (
    <div className="home" dir={isFrench ? "ltr" : "rtl"}>
      <section className="hero">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <button
              className="language-toggle"
              type="button"
              aria-pressed={isFrench}
              onClick={() => setIsFrench(!isFrench)}
            >
              {copy.lang}
            </button>
            <div className="kicker">
              <Sparkles size={15} /> {copy.kicker}
            </div>
            <h1>
              {copy.title}
            </h1>
            <p>
              {copy.intro}
            </p>
            <div className="hero-actions">
              <Link to="/services" className="btn btn-primary">
                {copy.services} <ArrowLeft size={18} />
              </Link>
              <Link to="/contact" className="btn btn-ghost-light">
                {copy.contact} <ArrowUpLeft size={17} />
              </Link>
            </div>
            <div className="hero-note">
              <span className="note-dot" /> {copy.note}
            </div>
          </div>
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="visual-frame">
              <img className="profile-full-image" src={suit} alt={isFrench ? "Jaber Fridhi" : "جابر فريضي"} />
              <div className="visual-caption">
                <span>جابر فريضي</span>
                <small>{isFrench ? "Services informatiques et numériques" : "خدمات إعلامية ورقمية"}</small>
              </div>
            </div>
            <div className="visual-stamp">
              {isFrench ? "Précision" : "دقة"}
              <br />
              <span>•</span>
              <br />
              {isFrench ? "Confiance" : "ثقة"}
            </div>
            <div className="visual-line" />
          </motion.div>
        </div>
        <div className="hero-bottom container">
          <span>{copy.glance}</span>
          <div className="hero-scroll">
            <span>{copy.more}</span>
            <ArrowLeft size={16} />
          </div>
        </div>
      </section>
      <section className="section services-overview container">
        <SectionHeading
          eyebrow={copy.serviceEyebrow}
          title={copy.serviceTitle}
          text={copy.serviceText}
        />
        <div className="services-grid">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={isFrench ? { ...s, title: frenchServices[s.id][0], short: frenchServices[s.id][1] } : s} featured={i === 0} exploreLabel={copy.explore} />
          ))}
        </div>
        <div className="section-end-link">
          <Link to="/services" className="text-link">
            {copy.allServices} <ArrowLeft size={17} />
          </Link>
        </div>
      </section>
      <section className="trust-section">
        <div className="container trust-grid">
          <div>
            <SectionHeading
              light
              eyebrow={copy.why}
              title={copy.trustTitle}
              text={copy.trustText}
            />
            <Link to="/about" className="btn btn-outline-light">
              {copy.story} <ArrowUpLeft size={17} />
            </Link>
          </div>
          <div className="trust-features">
            <div>
              <ShieldCheck />
              <strong>{copy.quality}</strong>
              <span>{copy.qualityText}</span>
            </div>
            <div>
              <Clock3 />
              <strong>{copy.timely}</strong>
              <span>{copy.timelyText}</span>
            </div>
            <div>
              <Layers3 />
              <strong>{copy.variety}</strong>
              <span>{copy.varietyText}</span>
            </div>
            <div>
              <Check />
              <strong>{copy.professional}</strong>
              <span>{copy.professionalText}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="about-preview section container">
        <div className="about-image-wrap">
          <img src={portrait} alt="صورة جابر فريضي" />
          <div className="image-label">
            {copy.trust}
            <br />
            <span>{copy.every}</span>
          </div>
        </div>
        <div className="about-preview-copy">
          <SectionHeading
            eyebrow={copy.about}
            title={copy.aboutTitle}
            text={copy.aboutText}
          />
          <ul className="check-list">
            <li>
              <Check size={17} /> {copy.check1}
            </li>
            <li>
              <Check size={17} /> {copy.check2}
            </li>
            <li>
              <Check size={17} /> {copy.check3}
            </li>
          </ul>
          <Link to="/about" className="text-link">
            {copy.know} <ArrowLeft size={17} />
          </Link>
        </div>
      </section>
      <section className="cta-section container">
        <div>
          <span className="eyebrow">{copy.haveRequest}</span>
          <h2>{copy.ready}</h2>
        </div>
        <Link to="/contact" className="btn btn-primary">
          {copy.now} <ArrowUpLeft size={18} />
        </Link>
      </section>
    </div>
  );
}
