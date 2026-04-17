import React from "react";
import { Container } from "@website-builder/ui";
import type { HeroProps } from "./schema";

const backgroundStyles: Record<string, React.CSSProperties> = {
  gradient: {
    background:
      "linear-gradient(135deg, var(--color-primary, #1a1a2e) 0%, var(--color-secondary, #16213e) 100%)",
  },
  solid: {
    backgroundColor: "var(--color-primary, #1a1a2e)",
  },
  image: {},
};

export function Hero({
  kicker,
  headline,
  description,
  primaryCTAText,
  primaryCTAHref,
  secondaryCTAText,
  secondaryCTAHref,
  backgroundStyle = "gradient",
  backgroundImageUrl,
  imageUrl,
  emailPlaceholder,
  align = "center",
  layout = "classic",
}: HeroProps) {
  // Asset paths
  const heroMainPath = "/assets/authantimate/hero/hero-main.webp";
  const shape01Path = "/assets/authantimate/shape/shape-01.png";
  const shape02Path = "/assets/authantimate/shape/shape-02.svg";
  const shape03Path = "/assets/authantimate/shape/shape-03.svg";

  const bgStyle: React.CSSProperties =
    backgroundStyle === "image" && backgroundImageUrl
      ? {
          backgroundImage: `url(${backgroundImageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }
      : (backgroundStyles[backgroundStyle] ?? backgroundStyles.gradient ?? {});

  if (layout === "authantimate") {
    return (
      <section
        style={{
          ...bgStyle,
          background: "linear-gradient(180deg, #ffffff 0%, #f2f4ff 100%)",
          padding: "110px 0 80px",
          position: "relative",
          overflow: "hidden",
          fontFamily: "var(--font-family, Inter, sans-serif)",
        }}
      >
        <Container maxWidth="xl" padding="md">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
              gap: "28px",
              alignItems: "center",
            }}
          >
            <div>
              {kicker && (
                <p
                  style={{
                    margin: "0 0 10px",
                    color: "var(--color-text)",
                    fontWeight: 600,
                  }}
                >
                  {kicker}
                </p>
              )}
              <h1
                style={{
                  margin: "0 0 12px",
                  fontSize: "clamp(2rem,5vw,3.5rem)",
                  lineHeight: 1.15,
                  color: "#111827",
                  fontWeight: 800,
                }}
              >
                {headline}
              </h1>
              {description && (
                <p
                  style={{
                    margin: "0 0 26px",
                    color: "#4b5563",
                    lineHeight: 1.7,
                  }}
                >
                  {description}
                </p>
              )}

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                  marginBottom: "12px",
                }}
              >
                <input
                  type="text"
                  value=""
                  readOnly
                  placeholder={emailPlaceholder || "Enter your email address"}
                  style={{
                    borderRadius: "9999px",
                    border: "1px solid #d1d5db",
                    padding: "10px 16px",
                    minWidth: "220px",
                    color: "#6b7280",
                    background: "#fff",
                  }}
                />
                {primaryCTAText && (
                  <a
                    href={primaryCTAHref ?? "#"}
                    style={{
                      textDecoration: "none",
                      borderRadius: "9999px",
                      background: "#111827",
                      color: "#fff",
                      fontWeight: 700,
                      padding: "10px 18px",
                      fontSize: "0.92rem",
                    }}
                  >
                    {primaryCTAText}
                  </a>
                )}
              </div>

              {secondaryCTAText && (
                <a
                  href={secondaryCTAHref ?? "#"}
                  style={{
                    textDecoration: "none",
                    color: "#4f46e5",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                  }}
                >
                  {secondaryCTAText}
                </a>
              )}
            </div>
            <div style={{ position: "relative" }}>
              <img
                src={shape01Path}
                alt="shape"
                style={{
                  position: "absolute",
                  left: "-30px",
                  top: "-20px",
                  width: "28px",
                  opacity: 0.75,
                }}
              />
              <img
                src={shape02Path}
                alt="shape"
                style={{
                  position: "absolute",
                  right: "10px",
                  bottom: "0",
                  width: "20px",
                  opacity: 0.8,
                }}
              />
              <img
                src={shape03Path}
                alt="shape"
                style={{
                  position: "absolute",
                  right: "-10px",
                  bottom: "18px",
                  width: "12px",
                  opacity: 0.9,
                }}
              />
              <img
                src={imageUrl || heroMainPath}
                alt={headline}
                style={{
                  width: "100%",
                  borderRadius: "14px",
                  border: "1px solid #dbe0f2",
                  boxShadow: "0 16px 36px rgba(0,0,0,0.12)",
                }}
              />
            </div>
          </div>
        </Container>
      </section>
    );
  }

  if (layout === "split-card") {
    return (
      <section
        style={{
          ...bgStyle,
          padding: "96px 0",
          fontFamily: "var(--font-family, Inter, sans-serif)",
        }}
      >
        <Container maxWidth="xl" padding="md">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr",
              gap: "22px",
              alignItems: "stretch",
            }}
          >
            <div
              style={{
                borderRadius: "18px",
                padding: "38px",
                background: "#fff",
                boxShadow: "var(--shadow-xl)",
              }}
            >
              {kicker && (
                <p
                  style={{
                    margin: "0 0 12px",
                    color: "var(--color-primary)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    fontSize: "0.8rem",
                  }}
                >
                  {kicker}
                </p>
              )}
              <h1
                style={{
                  margin: "0 0 14px",
                  fontSize: "clamp(2rem,4vw,3rem)",
                  color: "#0f172a",
                  lineHeight: 1.15,
                }}
              >
                {headline}
              </h1>
              {description && (
                <p
                  style={{
                    margin: "0 0 24px",
                    color: "#64748b",
                    lineHeight: 1.7,
                  }}
                >
                  {description}
                </p>
              )}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {primaryCTAText && (
                  <a href={primaryCTAHref ?? "#"} style={ctaPrimaryStyle}>
                    {primaryCTAText}
                  </a>
                )}
                {secondaryCTAText && (
                  <a href={secondaryCTAHref ?? "#"} style={ctaSecondaryStyle}>
                    {secondaryCTAText}
                  </a>
                )}
              </div>
            </div>
            <div
              style={{
                borderRadius: "18px",
                background: "linear-gradient(135deg, #312e81, #4f46e5)",
                padding: "20px",
                color: "#fff",
                display: "grid",
                placeItems: "center",
              }}
            >
              <img
                src={imageUrl || heroMainPath}
                alt={headline}
                style={{
                  width: "100%",
                  borderRadius: "12px",
                  boxShadow: "0 12px 26px rgba(0,0,0,0.24)",
                }}
              />
            </div>
          </div>
        </Container>
      </section>
    );
  }

  const sectionStyle: React.CSSProperties = {
    ...bgStyle,
    padding: "96px 0",
    fontFamily: "var(--font-family, Inter, sans-serif)",
    position: "relative",
    overflow: "hidden",
  };

  const contentStyle: React.CSSProperties = {
    textAlign: align,
    color: "#ffffff",
    display: "flex",
    flexDirection: "column",
    alignItems:
      align === "left"
        ? "flex-start"
        : align === "right"
          ? "flex-end"
          : "center",
    gap: "24px",
  };

  return (
    <section style={sectionStyle}>
      <Container maxWidth="xl" padding="md">
        <div style={contentStyle}>
          {kicker && (
            <p style={{ margin: 0, opacity: 0.85, fontWeight: 700 }}>
              {kicker}
            </p>
          )}
          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              lineHeight: "1.15",
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            {headline}
          </h1>
          {description && (
            <p
              style={{
                fontSize: "clamp(1rem, 2vw, 1.25rem)",
                opacity: 0.85,
                maxWidth: "560px",
                margin: 0,
                lineHeight: "1.6",
              }}
            >
              {description}
            </p>
          )}
          {(primaryCTAText ?? secondaryCTAText) && (
            <div
              style={{
                display: "flex",
                gap: "16px",
                flexWrap: "wrap",
                justifyContent:
                  align === "left"
                    ? "flex-start"
                    : align === "right"
                      ? "flex-end"
                      : "center",
              }}
            >
              {primaryCTAText && (
                <a href={primaryCTAHref ?? "#"} style={ctaPrimaryStyle}>
                  {primaryCTAText}
                </a>
              )}
              {secondaryCTAText && (
                <a href={secondaryCTAHref ?? "#"} style={ctaSecondaryStyle}>
                  {secondaryCTAText}
                </a>
              )}
            </div>
          )}
          {(imageUrl || heroMainPath) && (
            <div
              style={{
                marginTop: "32px",
                width: "100%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <img
                src={imageUrl || heroMainPath}
                alt={headline}
                style={{
                  maxWidth: "100%",
                  maxHeight: "400px",
                  objectFit: "contain",
                  borderRadius: "12px",
                  boxShadow: "var(--shadow-xl)",
                }}
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

const ctaPrimaryStyle: React.CSSProperties = {
  padding: "14px 32px",
  backgroundColor: "#ffffff",
  color: "var(--color-primary, #1a1a2e)",
  borderRadius: "var(--radius-full, 9999px)",
  fontWeight: 700,
  fontSize: "1rem",
  textDecoration: "none",
  border: "none",
  cursor: "pointer",
  transition: "opacity 0.15s ease",
};

const ctaSecondaryStyle: React.CSSProperties = {
  padding: "14px 32px",
  backgroundColor: "transparent",
  color: "#ffffff",
  borderRadius: "var(--radius-full, 9999px)",
  fontWeight: 700,
  fontSize: "1rem",
  textDecoration: "none",
  border: "2px solid rgba(255,255,255,0.6)",
  cursor: "pointer",
  transition: "opacity 0.15s ease",
};
