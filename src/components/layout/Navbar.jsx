import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpLeft } from "lucide-react";
const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/services", label: "خدماتنا" },
  { to: "/about", label: "من نحن" },
  { to: "/portfolio", label: "معرض الأعمال" },
  { to: "/contact", label: "اتصل بنا" },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="nav-inner container">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">ج</span>
          <span>
            <strong>فضاء جابر فريضي</strong>
            <small>للخدمات الإعلامية</small>
          </span>
        </Link>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            className="nav-cta"
            to="/contact"
            onClick={() => setOpen(false)}
          >
            ابدأ الآن <ArrowUpLeft size={16} />
          </Link>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="القائمة"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
