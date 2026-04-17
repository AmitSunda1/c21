import React from "react";
import { Container } from "@website-builder/ui";
import type { FeaturesProps } from "./schema";

const variantBg: Record<string, string> = {
  light: "var(--color-background, #fff)",
  dark: "var(--color-primary, #1a1a2e)",
  accent: "var(--color-surface, #f8fafc)",
};

const variantText: Record<string, string> = {
  light: "var(--color-text, #0f172a)",
  dark: "#ffffff",
  accent: "var(--color-text, #0f172a)",
};

const defaultIcons = ["⚡", "🔒", "🎯", "🚀", "💡", "🛡️", "📊", "🔧", "🌟"];

export function Features({
  kicker,
  heading,
  subheading,
  features,
  columns = "3",
  variant = "light",
  layout = "cards",
}: FeaturesProps) {
  const textColor = variantText[variant] ?? variantText.light;

  const sectionStyle: React.CSSProperties = {
    backgroundColor: variantBg[variant] ?? variantBg.light,
    padding: "80px 0",
    fontFamily: "var(--font-family, Inter, sans-serif)",
  };

  if (layout === "timeline") {
    return (
      <section style={sectionStyle}>
        <Container maxWidth="xl" padding="md">
          <div
            style={{
              maxWidth: "760px",
              margin: "0 auto",
              textAlign: "center",
              marginBottom: "48px",
            }}
          >
            {kicker && (
              <p
                style={{
                  margin: 0,
                  color: "var(--color-primary)",
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  textTransform: "uppercase",
                }}
              >
                {kicker}
              </p>
            )}
            <h2
              style={{
                margin: "8px 0",
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                color: textColor,
              }}
            >
              {heading}
            </h2>
            {subheading && (
              <p
                style={{
                  margin: 0,
                  color: "var(--color-muted)",
                  lineHeight: 1.6,
                }}
              >
                {subheading}
              </p>
            )}
          </div>
          <div style={{ display: "grid", gap: "14px" }}>
            {features.map((feature, idx) => (
              <div
                key={idx}
                style={{
                  display: "grid",
                  gridTemplateColumns: "42px 1fr",
                  gap: "14px",
                  alignItems: "start",
                }}
              >
                <div
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "9999px",
                    background: "var(--color-primary)",
                    color: "var(--color-primary-fg)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                  }}
                >
                  {idx + 1}
                </div>
                <div
                  style={{
                    border: "1px solid var(--color-border)",
                    borderRadius: "10px",
                    padding: "14px 16px",
                    background: "var(--color-surface)",
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 6px",
                      color: textColor,
                      fontSize: "1rem",
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      color:
                        variant === "dark"
                          ? "rgba(255,255,255,0.75)"
                          : "var(--color-muted)",
                      fontSize: "0.92rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  const gridColumns =
    layout === "auth-grid"
      ? "repeat(2, minmax(0,1fr))"
      : `repeat(${columns}, 1fr)`;

  return (
    <section style={sectionStyle}>
      <Container maxWidth="xl" padding="md">
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          {kicker && (
            <p
              style={{
                margin: 0,
                color: "var(--color-primary)",
                fontWeight: 700,
                fontSize: "0.8rem",
                textTransform: "uppercase",
              }}
            >
              {kicker}
            </p>
          )}
          <h2
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontWeight: 800,
              color: textColor,
              margin: "8px 0 12px",
              letterSpacing: "-0.01em",
            }}
          >
            {heading}
          </h2>
          {subheading && (
            <p
              style={{
                fontSize: "1.125rem",
                color:
                  variant === "dark"
                    ? "rgba(255,255,255,0.7)"
                    : "var(--color-muted, #64748b)",
                margin: 0,
                maxWidth: "560px",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              {subheading}
            </p>
          )}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: gridColumns,
            gap: layout === "auth-grid" ? "18px" : "32px",
          }}
        >
          {features.map((feature, idx) => {
            const isUrl =
              feature.icon &&
              (feature.icon.startsWith("http") ||
                feature.icon.startsWith("data:image"));
            return (
              <div
                key={idx}
                style={{
                  padding: layout === "auth-grid" ? "24px" : "32px",
                  borderRadius: "var(--radius-lg, 12px)",
                  border: `1px solid ${variant === "dark" ? "rgba(255,255,255,0.1)" : "var(--color-border, #e2e8f0)"}`,
                  background:
                    layout === "auth-grid"
                      ? "linear-gradient(135deg, rgba(79,70,229,0.08), rgba(99,102,241,0.03))"
                      : variant === "dark"
                        ? "rgba(255,255,255,0.05)"
                        : "var(--color-surface, #f8fafc)",
                }}
              >
                <span
                  style={{
                    fontSize: layout === "auth-grid" ? "1.5rem" : "2rem",
                    marginBottom: "12px",
                    display: "block",
                  }}
                >
                  {isUrl ? (
                    <img
                      src={feature.icon}
                      alt={feature.title}
                      style={{ height: "40px", objectFit: "contain" }}
                    />
                  ) : (
                    (feature.icon ?? defaultIcons[idx % defaultIcons.length])
                  )}
                </span>
                <h3
                  style={{
                    fontSize: "1.125rem",
                    fontWeight: 700,
                    color: textColor,
                    margin: "0 0 8px",
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.9375rem",
                    color:
                      variant === "dark"
                        ? "rgba(255,255,255,0.7)"
                        : "var(--color-muted, #64748b)",
                    margin: 0,
                    lineHeight: "1.6",
                  }}
                >
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
