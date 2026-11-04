import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { MessageCircle, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
export default function Layout({ children }) {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <a
        className="whatsapp-float"
        href="https://wa.me/21698727324"
        target="_blank"
        rel="noreferrer"
        aria-label="تواصل عبر واتساب"
      >
        <MessageCircle size={23} />
      </a>
      {showTop && (
        <button
          className="to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="العودة إلى الأعلى"
        >
          <ArrowUp size={19} />
        </button>
      )}
    </>
  );
}
