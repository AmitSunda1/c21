import React from "react";
import { Container } from "@website-builder/ui";
import type { AboutProps } from "./schema";

export function About({
  badge,
  heading,
  highlight,
  description,
  imageUrl,
  items,
  ctaText,
  ctaHref,
  layout = "split",
}: AboutProps) {
  const isAuth = layout === "authantimate";
  const isBlitz = layout === "blitz-clone";
  const isCohort = layout === "web-cohort";

  const wrapperStyle: React.CSSProperties = {
    padding: layout === "stacked" ? "64px 0" : "80px 0",
    background: isAuth
      ? "linear-gradient(180deg, #f4f6ff 0%, #ffffff 100%)"
      : isBlitz
        ? "linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)"
        : isCohort
          ? "linear-gradient(180deg, #0f172a 0%, #111827 100%)"
          : "var(--color-background, #fff)",
    fontFamily: "var(--font-family, Inter, sans-serif)",
  };

  const cardStyle: React.CSSProperties = {
    borderRadius: isBlitz ? "16px" : "var(--radius-lg, 12px)",
    border: isCohort
      ? "1px solid rgba(148, 163, 184, 0.25)"
      : "1px solid var(--color-border, #e2e8f0)",
    background: isCohort
      ? "rgba(255,255,255,0.04)"
      : "var(--color-surface, #f8fafc)",
    padding: "20px",
  };

  const aboutAuthImagePath = "/assets/authantimate/about/about-light-01.png";
  const resolvedImage = imageUrl || (isAuth ? aboutAuthImagePath : "");

  if (layout === "stacked") {
    return (
      <section style={wrapperStyle}>
        <Container maxWidth="xl" padding="md">
          <div
            style={{
              textAlign: "center",
              maxWidth: "760px",
              margin: "0 auto 40px",
            }}
          >
            {badge && (
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "var(--color-primary)",
                  textTransform: "uppercase",
                }}
              >
                {badge}
              </span>
            )}
            <h2
              style={{
                margin: "10px 0",
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                color: isCohort ? "#f8fafc" : "var(--color-text, #0f172a)",
              }}
            >
              {heading}{" "}
              {highlight && (
                <span style={{ color: "var(--color-primary)" }}>
                  {highlight}
                </span>
              )}
            </h2>
            {description && (
              <p
                style={{
                  color: "var(--color-muted, #64748b)",
                  lineHeight: 1.7,
                }}
              >
                {description}
              </p>
            )}
          </div>
          <div
            style={{
              display: "grid",
              gap: "16px",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            }}
          >
            {items.map((item, idx) => (
              <div key={idx} style={cardStyle}>
                <h3
                  style={{
                    margin: "0 0 6px",
                    color: isCohort ? "#f8fafc" : "var(--color-text, #0f172a)",
                    fontSize: "1rem",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "var(--color-muted, #64748b)",
                    fontSize: "0.92rem",
                  }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section style={wrapperStyle}>
      <Container maxWidth="xl" padding="md">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            gap: "32px",
            alignItems: "center",
          }}
        >
          <div>
            {badge && (
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "var(--color-primary)",
                  textTransform: "uppercase",
                }}
              >
                {badge}
              </span>
            )}
            <h2
              style={{
                margin: "10px 0",
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                color: "var(--color-text, #0f172a)",
              }}
            >
              {heading}{" "}
              {highlight && (
                <span style={{ color: "var(--color-primary)" }}>
                  {highlight}
                </span>
              )}
            </h2>
            {description && (
              <p
                style={{
                  margin: "0 0 18px",
                  color: "var(--color-muted, #64748b)",
                  lineHeight: 1.7,
                }}
              >
                {description}
              </p>
            )}
            <div style={{ display: "grid", gap: "12px" }}>
              {items.map((item, idx) => (
                <div key={idx} style={cardStyle}>
                  <div
                    style={{
                      display: "flex",
                      gap: "12px",
                      alignItems: "flex-start",
                    }}
                  >
                    <div
                      style={{
                        width: "30px",
                        height: "30px",
                        borderRadius: "9999px",
                        background: "var(--color-primary)",
                        color: "var(--color-primary-fg)",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        fontSize: "0.85rem",
                      }}
                    >
                      {idx + 1}
                    </div>
                    <div>
                      <h3
                        style={{
                          margin: "0 0 4px",
                          color: isCohort
                            ? "#f8fafc"
                            : "var(--color-text, #0f172a)",
                          fontSize: "1rem",
                        }}
                      >
                        {item.title}
                      </h3>
                      <p
                        style={{
                          margin: 0,
                          color: "var(--color-muted, #64748b)",
                          fontSize: "0.92rem",
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {ctaText && (
              <a
                href={ctaHref ?? "#"}
                style={{
                  marginTop: "20px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "var(--color-text, #0f172a)",
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                {ctaText} <span>→</span>
              </a>
            )}
          </div>
          <div>
            {resolvedImage ? (
              <img
                src={resolvedImage}
                alt={heading}
                style={{
                  width: "100%",
                  borderRadius: "16px",
                  border: "1px solid var(--color-border, #e2e8f0)",
                  boxShadow: "var(--shadow-lg)",
                  objectFit: "cover",
                  maxHeight: "460px",
                }}
              />
            ) : (
              <div
                style={{
                  borderRadius: "16px",
                  background: "linear-gradient(135deg, #dbeafe, #f3e8ff)",
                  minHeight: "340px",
                }}
              />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
