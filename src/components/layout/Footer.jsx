import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ArrowUpLeft } from "lucide-react";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark">ج</span>
            <span>
              <strong>فضاء جابر فريضي</strong>
              <small>للخدمات الإعلامية</small>
            </span>
          </Link>
          <p>
            خدمات إعلامية ورقمية ومكتبية متكاملة، نرافقك لإنجاز أعمالك بكل
            احترافية ودقة.
          </p>
        </div>
        <div>
          <h4>روابط سريعة</h4>
          <Link to="/services">خدماتنا</Link>
          <Link to="/about">من نحن</Link>
          <Link to="/portfolio">معرض الأعمال</Link>
        </div>
        <div>
          <h4>تواصل معنا</h4>
          <a href="tel:+21698727324">
            <Phone size={16} /> +216 98 727 324
          </a>
          <a href="mailto:jaberfridhi@gmail.com">
            <Mail size={16} /> jaberfridhi@gmail.com
          </a>
          <span>
            <MapPin size={16} /> شارع الحرية، فوسانة، القصرين
          </span>
        </div>
      </div>
      <div className="footer-bottom container">
        <span>
          © {new Date().getFullYear()} فضاء جابر فريضي. جميع الحقوق محفوظة.
        </span>
        <Link to="/contact">
          نحن هنا لمساعدتك <ArrowUpLeft size={15} />
        </Link>
      </div>
    </footer>
  );
}
