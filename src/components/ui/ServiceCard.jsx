import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpLeft } from "lucide-react";
export default function ServiceCard({ service, featured = false, exploreLabel = "اكتشف المزيد" }) {
  const Icon = service.icon;
  return (
    <article className={`service-card ${featured ? "featured" : ""}`}>
      <div className="service-icon">
        <Icon size={23} strokeWidth={1.7} />
      </div>
      <span className="service-number">
        0
        {service.id === "printing"
          ? 1
          : service.id === "binding"
            ? 2
            : service.id === "school"
              ? 3
              : service.id === "jobs"
                ? 4
                : service.id === "digital"
                  ? 5
                  : 6}
      </span>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      <Link to="/services" className="text-link">
        {exploreLabel} <ArrowUpLeft size={16} />
      </Link>
    </article>
  );
}
