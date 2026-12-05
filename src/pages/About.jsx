import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpLeft, Check, Target, Eye, HeartHandshake } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import SectionHeading from "../components/ui/SectionHeading";
import portrait from "../assets/images/IMG-20261018-WA0001.jpg";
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
