import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpLeft, Target, Eye, HeartHandshake } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import SectionHeading from "../components/ui/SectionHeading";
import portrait from "../assets/images/profile.jpeg";

const serviceGroups = [
  {
    title: "البحوث والخدمات المدرسية والجامعية",
    subtitle: "Recherches et services scolaires et universitaires",
    items: ["بحوث مدرسية وجامعية – Recherches scolaires et universitaires", "إعداد الامتحانات والتمارين والعروض – Préparation d'examens, exercices et présentations", "الترسيم المدرسي والجامعي عن بُعد – Inscriptions scolaires et universitaires en ligne"],
  },
  {
    title: "النسخ والطباعة", subtitle: "Photocopie et impression",
    items: ["نسخ وطباعة بالأبيض والأسود والألوان – Photocopie et impression noir et blanc / couleur", "طباعة الصور والوثائق والبحوث – Impression de photos, documents et recherches", "طباعة من الهاتف أو البريد الإلكتروني – Impression depuis téléphone ou e-mail"],
  },
  {
    title: "الكتابة ومعالجة الوثائق", subtitle: "Saisie et traitement de documents",
    items: ["كتابة وتنسيق النصوص والوثائق – Saisie et mise en forme de documents", "تحرير المطالب والعرائض والشكاوى – Rédaction de demandes, pétitions et réclamations", "إعداد السير الذاتية والرسائل الإدارية – CV et lettres administratives"],
  },
  {
    title: "المسح الضوئي والخدمات الرقمية", subtitle: "Numérisation et services numériques",
    items: ["مسح ضوئي (Scanner) – Numérisation", "تحويل الملفات إلى PDF – Conversion en PDF", "إرسال واستقبال الملفات إلكترونيا – Envoi et réception de fichiers", "نسخ الملفات على USB – Copie sur clé USB"],
  },
  {
    title: "التغليف والتجليد", subtitle: "Reliure et plastification",
    items: ["تجليد الكتب والكراسات باللولب (Spirale) – Reliure spirale", "تغليف الكتب والوثائق – Couverture et plastification"],
  },
  {
    title: "الخدمات الإدارية والإلكترونية", subtitle: "Services administratifs et en ligne",
    items: ["التسجيل في المناظرات والانتدابات – Inscription aux concours et recrutements", "تعمير الاستمارات وتقديم المطالب – Remplissage de formulaires et dépôt de demandes", "استخراج وطباعة الوثائق – Obtention et impression de documents", "استخلاص الفواتير – Paiement de factures", "المساعدة في الإجراءات الإدارية الإلكترونية – Assistance aux démarches administratives en ligne"],
  },
  {
    title: "الإعلامية وصيانة الحاسوب", subtitle: "Informatique et maintenance",
    items: ["إصلاح وصيانة الحواسيب – Réparation et maintenance PC", "تثبيت Windows والبرامج – Installation de Windows et logiciels", "تهيئة الحاسوب ومعالجة الأعطال – Formatage et dépannage informatique", "إعداد الإنترنت والشبكات – Configuration Internet et réseaux"],
  },
  {
    title: "الخدمات المالية", subtitle: "Services financiers",
    items: ["إرسال واستقبال الأموال عبر D17 – Transfert et réception d'argent via D17"],
  },
  {
    title: "الأدوات والمستلزمات المكتبية", subtitle: "Fournitures scolaires et bureautiques",
    items: ["أدوات مدرسية ومكتبية – Fournitures scolaires et de bureau", "ملفات وأغلفة وكراسات – Chemises, protège-documents et cahiers"],
  },
];
export default function About() {
  return (
    <>
      <PageHero
        eyebrow="من نحن"
        title={
          <>
            مساحة عملية،
            <br />
            <em>بروح مهنية.</em>
          </>
        }
        text="نؤمن أن الخدمة الجيدة تبدأ بفهم احتياجك، وتنتهي بعمل مرتب يمكنك الاعتماد عليه."
      />
      <section className="section container about-story">
        <div className="story-copy">
          <SectionHeading
            eyebrow="قصتنا"
            title={
              <>
                نساعدك على إنجاز
                <br />
                <span>ما يشغلك.</span>
              </>
            }
            text="فضاء جابر فريضي للخدمات الإعلامية هو فضاء يقدم مجموعة متنوعة من الخدمات الإعلامية والرقمية والإدارية. نساعد التلاميذ والطلبة والباحثين والباحثين عن العمل في إنجاز وثائقهم ومشاريعهم واحتياجاتهم المكتبية بطريقة واضحة وعملية."
          />
          <p>
            هدفنا أن تجد في مكان واحد المساندة التي تحتاجها، من الطباعة والتجليد
            إلى تنسيق الملفات والمطالب المهنية، مع تعامل يحترم وقتك ويهتم
            بتفاصيل طلبك.
          </p>
          <Link to="/contact" className="btn btn-primary">
            تحدث معنا <ArrowUpLeft size={17} />
          </Link>
        </div>
        <div className="owner-card">
          <img src={portrait} alt="جابر فريضي" />
          <div>
            <span>صاحب الفضاء</span>
            <h3>جابر فريضي</h3>
            <p>نرافقك في تحويل احتياجك إلى ملف واضح وجاهز.</p>
          </div>
        </div>
      </section>
      <section className="section about-services">
        <div className="container">
          <SectionHeading
            eyebrow="FRIDHI-NET – نحن في خدمتكم"
            title="فضاء جابر فريضي للخدمات الإعلامية والمكتبية"
            text="هل تبحث عن خدمة إدارية أو إلكترونية؟ نقوم بمساعدتك في التسجيل والترسيم واستخراج الوثائق وتحرير المطالب واستخلاص الفواتير.\nBesoin d'un service administratif ou en ligne ? Nous vous accompagnons dans vos inscriptions, démarches administratives, demandes de documents et paiements de factures."
          />
          <div className="about-services-intro">
            <h3>SERVICES INFORMATIQUES ET BUREAUTIQUES</h3>
            <p>📢 جميع الخدمات الإعلامية والمكتبية والإدارية في مكان واحد !<br />Tous vos services informatiques, bureautiques et administratifs au même endroit !</p>
          </div>
          <div className="about-services-grid">
            {serviceGroups.map((group, index) => (
              <article className="about-service-card" key={group.title}>
                <span className="about-service-number">{index + 1}</span>
                <h3>{group.title}</h3>
                <p className="about-service-subtitle">{group.subtitle}</p>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="about-services-outro">
            <strong>⭐ FRIDHI-NET</strong>
            <p>خدمات متنوعة – جودة في العمل – سرعة في الإنجاز<br />Des services variés – Qualité – Rapidité</p>
          </div>
        </div>
      </section>
      <section className="values-section">
        <div className="container">
          <SectionHeading
            eyebrow="ما نؤمن به"
            title="قيم بسيطة، تصنع فرقًا."
            text="هذه المبادئ حاضرة في طريقة تقديمنا لكل خدمة."
          />
          <div className="values-grid">
            <div>
              <Target />
              <h3>الوضوح</h3>
              <p>نشرح الخدمة ونفهم المطلوب قبل البدء.</p>
            </div>
            <div>
              <Eye />
              <h3>العناية</h3>
              <p>نراجع التفاصيل لتخرج النتيجة بصورة منظمة.</p>
            </div>
            <div>
              <HeartHandshake />
              <h3>الثقة</h3>
              <p>نتعامل مع كل طلب باحترام ومسؤولية.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
