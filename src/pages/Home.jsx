import React from "react";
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
import suit from "../assets/images/IMG-20261019-WA0000.jpg";
import portrait from "../assets/images/IMG-20261018-WA0001.jpg";
export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="kicker">
              <Sparkles size={15} /> خدمات تُنجز بثقة
            </div>
            <h1>
              كل ما تحتاجه
              <br />
              <em>في مكان واحد.</em>
            </h1>
            <p>
              فضاء جابر فريضي للخدمات الإعلامية — نرافقك لإنجاز وثائقك وأعمالك
              الرقمية والمكتبية بكل احترافية ودقة.
            </p>
            <div className="hero-actions">
              <Link to="/services" className="btn btn-primary">
                اكتشف خدماتنا <ArrowLeft size={18} />
              </Link>
              <Link to="/contact" className="btn btn-ghost-light">
                تواصل معنا <ArrowUpLeft size={17} />
              </Link>
            </div>
            <div className="hero-note">
              <span className="note-dot" /> خدمة قريبة منك في فوسانة، القصرين
            </div>
          </div>
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="visual-frame">
              <img src={suit} alt="جابر فريضي بالبدلة الرسمية" />
              <div className="visual-caption">
                <span>جابر فريضي</span>
                <small>خدمات إعلامية ورقمية</small>
              </div>
            </div>
            <div className="visual-stamp">
              دقة
              <br />
              <span>•</span>
              <br />
              ثقة
            </div>
            <div className="visual-line" />
          </motion.div>
        </div>
        <div className="hero-bottom container">
          <span>خدماتنا في لمحة</span>
          <div className="hero-scroll">
            <span>اكتشف المزيد</span>
            <ArrowLeft size={16} />
          </div>
        </div>
      </section>
      <section className="section services-overview container">
        <SectionHeading
          eyebrow="خدماتنا"
          title={
            <>
              نحوّل احتياجاتك إلى
              <br />
              <span>حلول واضحة ومنظمة.</span>
            </>
          }
          text="من الوثيقة الأولى إلى الملف الجاهز، تجد لدينا المساعدة التي تبحث عنها."
        />
        <div className="services-grid">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} featured={i === 0} />
          ))}
        </div>
        <div className="section-end-link">
          <Link to="/services" className="text-link">
            شاهد جميع الخدمات <ArrowLeft size={17} />
          </Link>
        </div>
      </section>
      <section className="trust-section">
        <div className="container trust-grid">
          <div>
            <SectionHeading
              light
              eyebrow="لماذا نحن؟"
              title={
                <>
                  الإنجاز الجيد
                  <br />
                  يبدأ من <span>الاهتمام.</span>
                </>
              }
              text="نضع احتياجك في المقدمة، ونعتني بكل تفصيل حتى تستلم عملك بالشكل الذي يليق بك."
            />
            <Link to="/about" className="btn btn-outline-light">
              اكتشف قصتنا <ArrowUpLeft size={17} />
            </Link>
          </div>
          <div className="trust-features">
            <div>
              <ShieldCheck />
              <strong>جودة موثوقة</strong>
              <span>عناية بالتفاصيل في كل خدمة</span>
            </div>
            <div>
              <Clock3 />
              <strong>إنجاز في الوقت</strong>
              <span>سرعة دون التفريط في الجودة</span>
            </div>
            <div>
              <Layers3 />
              <strong>تنوع عملي</strong>
              <span>خدمات متعددة تحت سقف واحد</span>
            </div>
            <div>
              <Check />
              <strong>تعامل احترافي</strong>
              <span>وضوح واحترام في كل خطوة</span>
            </div>
          </div>
        </div>
      </section>
      <section className="about-preview section container">
        <div className="about-image-wrap">
          <img src={portrait} alt="صورة جابر فريضي" />
          <div className="image-label">
            نبني الثقة
            <br />
            <span>بكل تعامل</span>
          </div>
        </div>
        <div className="about-preview-copy">
          <SectionHeading
            eyebrow="من نحن"
            title={
              <>
                مساحتك لإنجاز
                <br />
                <span>أعمالك بثقة.</span>
              </>
            }
            text="فضاء جابر فريضي للخدمات الإعلامية هو فضاء عملي يقدّم خدمات إعلامية ورقمية ومكتبية تساعد التلاميذ والطلبة والباحثين والباحثين عن العمل على إنجاز احتياجاتهم اليومية."
          />
          <ul className="check-list">
            <li>
              <Check size={17} /> وضوح في الخدمة من البداية
            </li>
            <li>
              <Check size={17} /> اهتمام حقيقي بتفاصيل ملفك
            </li>
            <li>
              <Check size={17} /> مساعدة قريبة وبأسلوب مهني
            </li>
          </ul>
          <Link to="/about" className="text-link">
            تعرّف علينا أكثر <ArrowLeft size={17} />
          </Link>
        </div>
      </section>
      <section className="cta-section container">
        <div>
          <span className="eyebrow">هل لديك طلب؟</span>
          <h2>
            جاهزون لمساعدتك
            <br />
            <span>في خطوتك القادمة.</span>
          </h2>
        </div>
        <Link to="/contact" className="btn btn-primary">
          تواصل معنا الآن <ArrowUpLeft size={18} />
        </Link>
      </section>
    </div>
  );
}
