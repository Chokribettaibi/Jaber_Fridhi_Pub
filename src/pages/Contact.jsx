import React, { useState } from "react";
import PageHero from "../components/ui/PageHero";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
} from "lucide-react";
export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (Object.values(form).every(Boolean)) setSent(true);
  };
  return (
    <>
      <PageHero
        eyebrow="اتصل بنا"
        title={
          <>
            لنبدأ من
            <br />
            <em>احتياجك.</em>
          </>
        }
        text="أرسل لنا تفاصيل طلبك أو تواصل مباشرة، وسنساعدك على تحديد الخطوة المناسبة."
      />
      <section className="section container contact-grid">
        <div className="contact-info">
          <h2>نحن قريبون منك.</h2>
          <p>
            للاستفسار أو طلب إحدى خدماتنا، يمكنك الاتصال بنا أو مراسلتنا عبر
            القنوات التالية.
          </p>
          <div className="contact-items">
            <a href="tel:+21698727324">
              <span>
                <Phone />
              </span>
              <div>
                <small>الهاتف</small>
                <strong>+216 98 727 324</strong>
              </div>
            </a>
            <a href="mailto:jaberfridhi@gmail.com">
              <span>
                <Mail />
              </span>
              <div>
                <small>البريد الإلكتروني</small>
                <strong>jaberfridhi@gmail.com</strong>
              </div>
            </a>
            <div>
              <span>
                <MapPin />
              </span>
              <div>
                <small>العنوان</small>
                <strong>شارع الحرية، فوسانة، القصرين، تونس</strong>
              </div>
            </div>
          </div>
          <a
            className="whatsapp-btn"
            href="https://wa.me/21698727324"
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={19} /> تواصل عبر واتساب
          </a>
          <div className="map-placeholder">
            <div>
              <MapPin size={25} />
              <strong>فوسانة، القصرين</strong>
              <span>موقعنا على الخريطة</span>
              <a
                href="https://maps.google.com/?q=Foussana,Kasserine,Tunisia"
                target="_blank"
                rel="noreferrer"
              >
                فتح خرائط Google
              </a>
            </div>
          </div>
        </div>
        <div className="contact-form-wrap">
          <div className="form-top">
            <span className="eyebrow">رسالة جديدة</span>
            <h2>أخبرنا بما تحتاج.</h2>
          </div>
          {sent ? (
            <div className="success-state">
              <CheckCircle2 size={42} />
              <h3>شكرًا لتواصلك</h3>
              <p>
                تم تجهيز رسالتك على الصفحة. للإرسال الفعلي، نرجو استخدام الهاتف
                أو واتساب أو البريد الإلكتروني.
              </p>
              <button
                className="btn btn-outline"
                onClick={() => setSent(false)}
              >
                إرسال رسالة أخرى
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <label>
                الاسم الكامل
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="اكتب اسمك الكامل"
                />
              </label>
              <div className="form-row">
                <label>
                  رقم الهاتف
                  <input
                    required
                    name="phone"
                    value={form.phone}
                    onChange={update}
                    placeholder="+216 ..."
                  />
                </label>
                <label>
                  البريد الإلكتروني
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={update}
                    placeholder="name@email.com"
                  />
                </label>
              </div>
              <label>
                نوع الخدمة
                <select
                  required
                  name="service"
                  value={form.service}
                  onChange={update}
                >
                  <option value="">اختر الخدمة</option>
                  <option>نسخ وطباعة الوثائق</option>
                  <option>تغليف وتجليد الكتب</option>
                  <option>البحوث والمشاريع المدرسية</option>
                  <option>تقديم مطالب الشغل</option>
                  <option>الخدمات الرقمية والمكتبية</option>
                </select>
              </label>
              <label>
                الرسالة
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={update}
                  placeholder="كيف يمكننا مساعدتك؟"
                  rows="5"
                />
              </label>
              <button className="btn btn-primary submit-btn">
                إرسال الطلب <Send size={17} />
              </button>
              <small className="form-note">
                لن يتم إرسال البيانات إلى خادم دون إعداد خدمة خلفية. يمكنك
                استخدام واتساب أو البريد للإرسال المباشر.
              </small>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
