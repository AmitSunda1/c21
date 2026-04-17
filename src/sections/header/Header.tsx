import React from "react";
import { Container } from "@website-builder/ui";
import type { HeaderProps } from "./schema";

export function Header({
  title,
  logoUrl,
  logoDarkUrl,
  subtitle,
  navLinks = [],
  showCTA,
  ctaText,
  ctaHref,
  variant = "light",
  layout = "classic",
}: HeaderProps) {
  const isDark = variant === "dark";

  const links =
    navLinks.length > 0
      ? navLinks
      : [
          { label: "Home", href: "#" },
          { label: "Features", href: "#" },
          { label: "Pages", href: "#" },
          { label: "Support", href: "#" },
        ];

  const authLogoLightPath = "/assets/authantimate/logo/logo-light.png";
  const authLogoDarkPath = "/assets/authantimate/logo/logo-dark.png";

  const resolvedLogo = logoUrl || (isDark ? authLogoLightPath : authLogoDarkPath);
  const resolvedLogoDark = logoDarkUrl || authLogoLightPath;

  if (layout === "auth-minimal") {
    return (
      <header
        style={{
          width: "100%",
          padding: "20px 0",
          position: "sticky",
          top: 0,
          zIndex: 1000,
          backdropFilter: "blur(6px)",
          background: isDark
            ? "rgba(9, 10, 20, 0.85)"
            : "rgba(255, 255, 255, 0.85)",
          borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "#e2e8f0"}`,
        }}
      >
        <Container maxWidth="xl" padding="md">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "14px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {resolvedLogo && (
                <img
                  src={isDark ? resolvedLogoDark : resolvedLogo}
                  alt={title}
                  style={{ height: "30px", width: "auto" }}
                />
              )}
              <div>
                <div
                  style={{
                    margin: 0,
                    fontWeight: 700,
                    fontSize: "1.08rem",
                    color: isDark ? "#fff" : "var(--color-text)",
                  }}
                >
                  {title}
                </div>
                {subtitle && (
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.78rem",
                      color: isDark
                        ? "rgba(255,255,255,0.65)"
                        : "var(--color-muted)",
                    }}
                  >
                    {subtitle}
                  </p>
                )}
              </div>
            </div>
            <nav style={{ display: "flex", gap: "22px", alignItems: "center" }}>
              {links.map((link, idx) => (
                <a
                  key={`${link.label}-${idx}`}
                  href={link.href}
                  style={{
                    textDecoration: "none",
                    color: isDark
                      ? "rgba(255,255,255,0.78)"
                      : "var(--color-muted)",
                    fontSize: "0.92rem",
                    fontWeight: 500,
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            {showCTA && ctaText && (
              <a
                href={ctaHref ?? "#"}
                style={{
                  textDecoration: "none",
                  borderRadius: "9999px",
                  background: "var(--color-primary)",
                  color: "var(--color-primary-fg)",
                  fontWeight: 600,
                  padding: "8px 18px",
                  fontSize: "0.88rem",
                }}
              >
                {ctaText}
              </a>
            )}
          </div>
        </Container>
      </header>
    );
  }

  if (layout === "auth-glass") {
    return (
      <header
        style={{
          width: "100%",
          padding: "18px 0",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <Container maxWidth="xl" padding="md">
          <div
            style={{
              borderRadius: "14px",
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "14px",
              border: "1px solid rgba(160, 174, 192, 0.3)",
              background:
                "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(51,65,85,0.85))",
              boxShadow: "0 12px 28px rgba(0,0,0,0.25)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {resolvedLogoDark && (
                <img
                  src={resolvedLogoDark}
                  alt={title}
                  style={{ height: "30px", width: "auto" }}
                />
              )}
              <div>
                <div
                  style={{
                    margin: 0,
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    color: "#fff",
                  }}
                >
                  {title}
                </div>
                {subtitle && (
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.76rem",
                      color: "rgba(255,255,255,0.65)",
                    }}
                  >
                    {subtitle}
                  </p>
                )}
              </div>
            </div>
            <nav style={{ display: "flex", gap: "18px", alignItems: "center" }}>
              {links.map((link, idx) => (
                <a
                  key={`${link.label}-${idx}`}
                  href={link.href}
                  style={{
                    textDecoration: "none",
                    color: "rgba(255,255,255,0.8)",
                    fontSize: "0.9rem",
                    fontWeight: 500,
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            {showCTA && ctaText && (
              <a
                href={ctaHref ?? "#"}
                style={{
                  textDecoration: "none",
                  borderRadius: "9999px",
                  border: "1px solid rgba(255,255,255,0.25)",
                  color: "#fff",
                  fontWeight: 600,
                  padding: "8px 18px",
                  fontSize: "0.88rem",
                }}
              >
                {ctaText}
              </a>
            )}
          </div>
        </Container>
      </header>
    );
  }

  return (
    <header
      style={{
        width: "100%",
        backgroundColor: isDark
          ? "var(--color-primary, #1a1a2e)"
          : "var(--color-background, #fff)",
        borderBottom: "1px solid var(--color-border, #e2e8f0)",
        padding: "16px 0",
        fontFamily: "var(--font-family, Inter, sans-serif)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <Container maxWidth="xl" padding="md">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {resolvedLogo && (
              <img
                src={isDark ? resolvedLogoDark : resolvedLogo}
                alt={title || "Logo"}
                style={{
                  height: "40px",
                  objectFit: "contain",
                  borderRadius: "4px",
                }}
              />
            )}
            <div>
              <p
                style={{
                  fontSize: "var(--font-size-xl, 1.25rem)",
                  fontWeight:
                    "var(--font-weight-bold, 700)" as React.CSSProperties["fontWeight"],
                  color: isDark
                    ? "var(--color-primary-fg, #fff)"
                    : "var(--color-text, #0f172a)",
                  margin: 0,
                }}
              >
                {title}
              </p>
              {subtitle && (
                <p
                  style={{
                    fontSize: "var(--font-size-sm, 0.875rem)",
                    color: isDark
                      ? "rgba(255,255,255,0.7)"
                      : "var(--color-muted, #64748b)",
                    margin: 0,
                  }}
                >
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          {showCTA && ctaText && (
            <a
              href={ctaHref ?? "#"}
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "8px 20px",
                backgroundColor: "var(--color-primary, #1a1a2e)",
                color: "var(--color-primary-fg, #fff)",
                borderRadius: "var(--radius-full, 9999px)",
                fontSize: "var(--font-size-sm, 0.875rem)",
                fontWeight: 600,
                textDecoration: "none",
                border: isDark ? "1px solid rgba(255,255,255,0.3)" : "none",
                cursor: "pointer",
                transition: "opacity 0.15s ease",
              }}
            >
              {ctaText}
            </a>
          )}
        </div>
      </Container>
    </header>
  );
}
