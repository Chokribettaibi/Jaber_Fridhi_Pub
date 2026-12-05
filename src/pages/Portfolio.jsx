import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpLeft, Maximize2, X } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/ui/PageHero";
import SectionHeading from "../components/ui/SectionHeading";

// Vite includes every supported image added to the folder at build time.
const imageModules = import.meta.glob(
  "../assets/images/travail/*.{jpg,jpeg,png,webp,svg}",
  { eager: true, import: "default", query: "?url" },
);

const projectDetails = {
  "IMG-20261107-WA0004": {
    title: "البحوث المدرسية",
    category: "تنسيق وتجهيز",
    description: "تنسيق وتجهيز البحوث والوثائق بشكل واضح ومرتب.",
  },
  "IMG-20261107-WA0005": {
    title: "تجليد الكتب",
    category: "ترتيب وحماية",
    description: "ترتيب وحماية الكتب والملفات لتبقى عملية ومتينة.",
  },
  "IMG-20261107-WA0006": {
    title: "الملفات الإدارية",
    category: "تنظيم واهتمام",
    description: "تنظيم الملفات الإدارية وتجهيزها بطريقة عملية وأنيقة.",
  },
  "IMG-20261107-WA0007": {
    title: "الوثائق المطبوعة",
    category: "وضوح وجودة",
    description: "طباعة وثائق واضحة بجودة مناسبة لكل استعمال.",
  },
  "IMG-20261107-WA0008": {
    title: "العروض التقديمية",
    category: "عرض واضح ومميز",
    description: "إعداد عروض تقديمية مرتبة وسهلة القراءة ومميزة.",
  },
  "IMG-20261107-WA0010": {
    title: "تفاصيل كل خدمة",
    category: "تنسيق وتجهيز",
    description: "كل خطوة مهمة لتسليم وثائق مرتبة وجاهزة للاستعمال.",
  },
};

const projects = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src], index) => {
    const filename = path.split("/").pop().replace(/\.[^.]+$/, "");
    const detail = projectDetails[filename] ?? {
      title: `إنجاز ${String(index + 1).padStart(2, "0")}`,
      category: "إنجاز",
      description: "إنجاز أُعدّ بعناية داخل فضاء العمل.",
    };

    return { id: filename, src, ...detail, number: String(index + 1).padStart(2, "0") };
  });

const categories = ["Tous", ...new Set(projects.map(({ category }) => category))];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [selectedProject, setSelectedProject] = useState(null);
  const filteredProjects = useMemo(
    () => (activeCategory === "Tous" ? projects : projects.filter(({ category }) => category === activeCategory)),
    [activeCategory],
  );

  useEffect(() => {
    if (!selectedProject) return undefined;
    const closeOnEscape = (event) => event.key === "Escape" && setSelectedProject(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedProject]);

  return (
    <>
      <PageHero
        eyebrow="المعرض"
        title={
          <>
            أعمال مرتبة،
            <br />
            <em>وانطباع يدوم.</em>
          </>
        }
        text="نماذج من فضاء العمل وخبرتنا في الطباعة وتجهيز الوثائق وإنهائها بعناية."
      />

      <section className="section container portfolio-section" aria-labelledby="portfolio-title">
        <SectionHeading
          eyebrow="أعمالنا"
          title={<span id="portfolio-title">التفاصيل تصنع الفرق.</span>}
          text="كل طلب نجهزه بمنهجية، من الورقة الأولى إلى اللمسة الأخيرة."
        />

        <div className="portfolio-toolbar" aria-label="تصفية الأعمال">
          <span className="portfolio-count">{filteredProjects.length} أعمال</span>
          <div className="portfolio-filters" role="tablist" aria-label="التصنيفات">
            {categories.map((category) => (
              <button
                className={activeCategory === category ? "is-active" : ""}
                key={category}
                onClick={() => setActiveCategory(category)}
                role="tab"
                aria-selected={activeCategory === category}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div className="portfolio-gallery" layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                className={`portfolio-project portfolio-project-${index % 3}`}
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.42, delay: Math.min(index * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
              >
                <button className="portfolio-project-button" type="button" onClick={() => setSelectedProject(project)}>
                  <span className="portfolio-image-wrap">
                    <img src={project.src} alt={project.title} loading="lazy" />
                    <span className="portfolio-image-overlay" aria-hidden="true">
                      <Maximize2 size={19} />
                      <span>عرض العمل</span>
                    </span>
                  </span>
                  <span className="portfolio-project-copy">
                    <span className="portfolio-project-meta">
                      <span>{project.category}</span>
                      <span>{project.number}</span>
                    </span>
                    <strong>{project.title}</strong>
                    <span>{project.description}</span>
                  </span>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="portfolio-note container">
        <div>
          <span className="eyebrow">مشروعك القادم</span>
          <h2>
            لنجعل ملفك يبدو
            <br />
            <span>بأفضل صورة.</span>
          </h2>
        </div>
        <Link to="/contact" className="btn btn-primary">
          ابدأ محادثة <ArrowUpLeft size={17} />
        </Link>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="portfolio-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`معاينة ${selectedProject.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="portfolio-lightbox-content"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.22 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="portfolio-lightbox-close" type="button" onClick={() => setSelectedProject(null)} aria-label="إغلاق المعاينة">
                <X size={22} />
              </button>
              <img src={selectedProject.src} alt={selectedProject.title} />
              <div>
                <span className="eyebrow">{selectedProject.category}</span>
                <h2>{selectedProject.title}</h2>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
