import React from "react";
import { Container } from "@website-builder/ui";
import type { ContactProps } from "./schema";

export function Contact({
  heading,
  description,
  address,
  email,
  phone,
  primaryButtonText,
  consentText,
  layout = "panel",
}: ContactProps) {
  const compact = layout === "compact";
  const split = layout === "split";
  const blitz = layout === "blitz-clone";
  const cohort = layout === "web-cohort";

  const sectionStyle: React.CSSProperties = {
    padding: "80px 0",
    background: split
      ? "linear-gradient(180deg, #f4f6ff 0%, #ffffff 100%)"
      : blitz
        ? "linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)"
        : cohort
          ? "linear-gradient(180deg, #0f172a 0%, #111827 100%)"
          : "var(--color-background, #fff)",
    fontFamily: "var(--font-family, Inter, sans-serif)",
  };

  const formCard: React.CSSProperties = {
    border: cohort
      ? "1px solid rgba(148,163,184,0.3)"
      : "1px solid var(--color-border, #e2e8f0)",
    background: cohort
      ? "rgba(255,255,255,0.04)"
      : "var(--color-surface, #f8fafc)",
    borderRadius: blitz ? "18px" : "14px",
    padding: compact ? "18px" : "26px",
  };

  return (
    <section style={sectionStyle}>
      <Container maxWidth="xl" padding="md">
        <div
          style={{
            display: "grid",
            gap: "22px",
            gridTemplateColumns: split ? "1.4fr 1fr" : "1fr",
          }}
        >
          <div style={formCard}>
            <h2
              style={{
                margin: "0 0 10px",
                fontSize: "clamp(1.6rem,3.8vw,2.3rem)",
                color: cohort ? "#f8fafc" : "var(--color-text)",
              }}
            >
              {heading}
            </h2>
            {description && (
              <p
                style={{
                  margin: "0 0 16px",
                  color: cohort
                    ? "rgba(226,232,240,0.8)"
                    : "var(--color-muted)",
                  lineHeight: 1.6,
                }}
              >
                {description}
              </p>
            )}
            <div
              style={{
                display: "grid",
                gap: "10px",
                gridTemplateColumns: compact
                  ? "1fr"
                  : "repeat(2, minmax(0,1fr))",
              }}
            >
              <input type="text" placeholder="Full name" style={fieldStyle} />
              <input
                type="email"
                placeholder="Email address"
                style={fieldStyle}
              />
              <input type="text" placeholder="Subject" style={fieldStyle} />
              <input type="tel" placeholder="Phone number" style={fieldStyle} />
            </div>
            <textarea
              rows={4}
              placeholder="Message"
              style={{ ...fieldStyle, marginTop: "10px", resize: "vertical" }}
            />
            {consentText && (
              <label
                style={{
                  display: "flex",
                  gap: "8px",
                  alignItems: "flex-start",
                  marginTop: "10px",
                  color: cohort
                    ? "rgba(226,232,240,0.75)"
                    : "var(--color-muted)",
                  fontSize: "0.86rem",
                }}
              >
                <input type="checkbox" />
                <span>{consentText}</span>
              </label>
            )}
            {primaryButtonText && (
              <button
                type="button"
                style={{
                  marginTop: "14px",
                  border: "none",
                  borderRadius: "9999px",
                  background: "var(--color-primary)",
                  color: "var(--color-primary-fg)",
                  padding: "10px 20px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {primaryButtonText}
              </button>
            )}
          </div>
          {split && (
            <aside style={formCard}>
              <h3
                style={{
                  margin: "0 0 10px",
                  color: cohort ? "#f8fafc" : "var(--color-text)",
                  fontSize: "1.1rem",
                }}
              >
                Find us
              </h3>
              {address && (
                <p style={metaStyle}>
                  <strong>Address:</strong> {address}
                </p>
              )}
              {email && (
                <p style={metaStyle}>
                  <strong>Email:</strong> {email}
                </p>
              )}
              {phone && (
                <p style={metaStyle}>
                  <strong>Phone:</strong> {phone}
                </p>
              )}
            </aside>
          )}
        </div>
      </Container>
    </section>
  );
}

const fieldStyle: React.CSSProperties = {
  width: "100%",
  borderRadius: "8px",
  border: "1px solid var(--color-border, #e2e8f0)",
  background: "var(--color-background, #fff)",
  padding: "10px 12px",
  color: "var(--color-text)",
  fontSize: "0.92rem",
  boxSizing: "border-box",
};

const metaStyle: React.CSSProperties = {
  margin: "0 0 8px",
  color: "var(--color-muted)",
  lineHeight: 1.7,
};
