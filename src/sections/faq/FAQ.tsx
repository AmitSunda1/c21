import React from "react";
import { Container } from "@website-builder/ui";
import type { FAQProps } from "./schema";

export function FAQ({
  kicker,
  heading,
  description,
  ctaText,
  ctaHref,
  items,
  layout = "accordion",
}: FAQProps) {
  const [open, setOpen] = React.useState<number>(0);
  const twoColumn = layout === "two-column";
  const auth = layout === "authantimate";
  const blitz = layout === "blitz-clone";
  const cohort = layout === "web-cohort";

  const sectionStyle: React.CSSProperties = {
    padding: "80px 0",
    background: auth
      ? "linear-gradient(180deg, #ffffff 0%, #f4f6ff 100%)"
      : blitz
        ? "linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)"
        : cohort
          ? "linear-gradient(180deg, #0f172a 0%, #111827 100%)"
          : "var(--color-background, #fff)",
    fontFamily: "var(--font-family, Inter, sans-serif)",
  };

  return (
    <section style={sectionStyle}>
      <Container maxWidth="xl" padding="md">
        <div
          style={{
            display: "grid",
            gap: "30px",
            gridTemplateColumns: twoColumn
              ? "minmax(0,1fr) minmax(0,1fr)"
              : "1fr",
          }}
        >
          <div>
            {kicker && (
              <div
                style={{
                  fontSize: "0.75rem",
                  textTransform: "uppercase",
                  color: "var(--color-primary)",
                  fontWeight: 700,
                }}
              >
                {kicker}
              </div>
            )}
            <h2
              style={{
                margin: "8px 0",
                fontSize: "clamp(1.7rem,4vw,2.7rem)",
                color: cohort ? "#f8fafc" : "var(--color-text)",
              }}
            >
              {heading}
            </h2>
            {description && (
              <p
                style={{
                  color: cohort
                    ? "rgba(226,232,240,0.8)"
                    : "var(--color-muted)",
                  margin: 0,
                  lineHeight: 1.7,
                }}
              >
                {description}
              </p>
            )}
            {ctaText && (
              <a
                href={ctaHref ?? "#"}
                style={{
                  marginTop: "14px",
                  display: "inline-block",
                  color: "var(--color-primary)",
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                {ctaText} →
              </a>
            )}
          </div>
          <div style={{ display: "grid", gap: "12px", alignContent: "start" }}>
            {items.map((item, idx) => {
              const isOpen = twoColumn || open === idx;
              return (
                <div
                  key={idx}
                  style={{
                    border: cohort
                      ? "1px solid rgba(148,163,184,0.3)"
                      : "1px solid var(--color-border)",
                    borderRadius: blitz ? "16px" : "12px",
                    background: cohort
                      ? "rgba(255,255,255,0.04)"
                      : "var(--color-surface, #f8fafc)",
                    overflow: "hidden",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpen((prev) => (prev === idx ? -1 : idx))}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "14px 16px",
                      border: "none",
                      background: "transparent",
                      color: cohort ? "#f8fafc" : "var(--color-text)",
                      fontWeight: 600,
                      cursor: twoColumn ? "default" : "pointer",
                    }}
                  >
                    {item.question}
                  </button>
                  {isOpen && (
                    <p
                      style={{
                        margin: 0,
                        padding: "0 16px 16px",
                        color: cohort
                          ? "rgba(226,232,240,0.78)"
                          : "var(--color-muted)",
                        lineHeight: 1.6,
                      }}
                    >
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
