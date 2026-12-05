import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpLeft, Check } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import { services } from "../data/services";
export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="الخدمات"
        title={
          <>
            حلول يومية،
            <br />
            <em>بلمسة احترافية.</em>
          </>
        }
        text="اختر الخدمة التي تحتاجها، ودعنا نساعدك على إنجازها بطريقة مرتبة وواضحة."
      />
      <section className="section container service-list">
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <article className="service-detail" key={s.id}>
              <div className="detail-index">0{i + 1}</div>
              <div className="detail-icon">
                <Icon size={27} />
              </div>
              <div className="detail-body">
                <h2>{s.title}</h2>
                <p>{s.description}</p>
                <ul>
                  {s.benefits.map((b) => (
                    <li key={b}>
                      <Check size={16} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/contact"
                className="round-link"
                aria-label={`اطلب خدمة ${s.title}`}
              >
                <ArrowUpLeft size={20} />
              </Link>
            </article>
          );
        })}
      </section>
      <section className="mini-cta container">
        <div>
          <span className="eyebrow">لم تجد ما تبحث عنه؟</span>
          <h2>تحدث معنا، سنحاول مساعدتك.</h2>
        </div>
        <Link to="/contact" className="btn btn-primary">
          تواصل معنا <ArrowUpLeft size={17} />
        </Link>
      </section>
    </>
  );
}
