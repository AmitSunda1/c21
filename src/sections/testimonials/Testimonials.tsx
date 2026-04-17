import React from "react";
import { Container } from "@website-builder/ui";
import type { TestimonialsProps, TestimonialItem } from "./schema";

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

function StarRating({ rating }: { rating: number }) {
  return (
    <span style={{ color: "#f59e0b", fontSize: "1rem", letterSpacing: "1px" }}>
      {Array.from({ length: 5 }, (_, i) => (i < rating ? "★" : "☆")).join("")}
    </span>
  );
}

function TestimonialCard({
  item,
  textColor,
  borderColor,
  bgColor,
  accent,
}: {
  item: TestimonialItem;
  textColor: string;
  borderColor: string;
  bgColor: string;
  accent?: boolean;
}) {
  const authUserOnePath = "/assets/authantimate/user/user-01.png";
  const authUserTwoPath = "/assets/authantimate/user/user-02.png";
  const avatarFallback = accent ? authUserOnePath : authUserTwoPath;
  const avatarSrc = item.avatarUrl || item.avatar || avatarFallback;

  return (
    <div
      style={{
        padding: accent ? "28px" : "32px",
        borderRadius: "var(--radius-lg, 12px)",
        border: `1px solid ${borderColor}`,
        background: accent
          ? "linear-gradient(135deg, rgba(79,70,229,0.08), rgba(99,102,241,0.03))"
          : bgColor,
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      {item.rating && <StarRating rating={item.rating} />}
      <p
        style={{
          fontSize: "1rem",
          color: textColor,
          lineHeight: "1.7",
          margin: 0,
          fontStyle: "italic",
        }}
      >
        "{item.quote}"
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginTop: "auto",
        }}
      >
        <img
          src={avatarSrc}
          alt={item.name}
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            objectFit: "cover",
            backgroundColor: "var(--color-border, #e2e8f0)",
            flexShrink: 0,
          }}
        />
        <div>
          <p
            style={{
              fontWeight: 700,
              fontSize: "0.9375rem",
              color: textColor,
              margin: "0 0 2px 0",
            }}
          >
            {item.name}
          </p>
          {(item.title ?? item.company) && (
            <p
              style={{
                fontSize: "0.8125rem",
                color: textColor,
                opacity: 0.65,
                margin: 0,
              }}
            >
              {[item.title, item.company].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function Testimonials({
  kicker,
  heading,
  subheading,
  testimonials,
  variant = "accent",
  layout = "cards",
}: TestimonialsProps) {
  const textColor = variantText[variant ?? "accent"] ?? "#0f172a";
  const borderColor =
    variant === "dark"
      ? "rgba(255,255,255,0.1)"
      : "var(--color-border, #e2e8f0)";
  const cardBg =
    variant === "dark"
      ? "rgba(255,255,255,0.05)"
      : "var(--color-background, #fff)";

  const sectionStyle: React.CSSProperties = {
    backgroundColor: variantBg[variant] ?? variantBg.accent,
    padding: "80px 0",
    fontFamily: "var(--font-family, Inter, sans-serif)",
  };

  if (layout === "spotlight") {
    const primary = testimonials[0];
    const others = testimonials.slice(1, 4);

    return (
      <section style={sectionStyle}>
        <Container maxWidth="xl" padding="md">
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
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
                fontSize: "clamp(1.75rem,3vw,2.5rem)",
                color: textColor,
              }}
            >
              {heading}
            </h2>
            {subheading && (
              <p
                style={{
                  margin: 0,
                  color:
                    variant === "dark"
                      ? "rgba(255,255,255,0.7)"
                      : "var(--color-muted)",
                }}
              >
                {subheading}
              </p>
            )}
          </div>
          {primary && (
            <TestimonialCard
              item={primary}
              textColor={textColor}
              borderColor={borderColor}
              bgColor={cardBg}
              accent
            />
          )}
          {others.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0,1fr))",
                gap: "18px",
                marginTop: "18px",
              }}
            >
              {others.map((item, idx) => (
                <TestimonialCard
                  key={idx}
                  item={item}
                  textColor={textColor}
                  borderColor={borderColor}
                  bgColor={cardBg}
                />
              ))}
            </div>
          )}
        </Container>
      </section>
    );
  }

  const cols =
    layout === "auth-slider"
      ? Math.min(testimonials.length, 2)
      : testimonials.length <= 2
        ? testimonials.length
        : 3;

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
              }}
            >
              {subheading}
            </p>
          )}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${cols || 1}, 1fr)`,
            gap: layout === "auth-slider" ? "18px" : "24px",
          }}
        >
          {testimonials.map((item, idx) => (
            <TestimonialCard
              key={idx}
              item={item}
              textColor={textColor}
              borderColor={borderColor}
              bgColor={cardBg}
              accent={layout === "auth-slider"}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
