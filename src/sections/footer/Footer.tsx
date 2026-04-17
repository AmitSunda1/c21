import React from "react";
import { Container } from "@website-builder/ui";
import type { FooterProps } from "./schema";

const socialIcons: Record<string, string> = {
  twitter: "𝕏",
  github: "⌥",
  linkedin: "in",
  instagram: "◈",
  facebook: "f",
  youtube: "▶",
};

export function Footer({
  brandName,
  logoUrl,
  logoDarkUrl,
  tagline,
  columns = [],
  copyrightText,
  showYear = true,
  newsletterPlaceholder,
  socialLinks = [],
  variant = "dark",
  layout = "columns",
}: FooterProps) {
  const isDark = variant === "dark";
  const year = new Date().getFullYear();
  
  const authLogoLightPath = "/assets/authantimate/logo/logo-light.png";
  const authLogoDarkPath = "/assets/authantimate/logo/logo-dark.png";
  
  const resolvedLogo = logoUrl || (isDark ? authLogoLightPath : authLogoDarkPath);
  const resolvedLogoDark = logoDarkUrl || authLogoLightPath;

  const copyright = copyrightText
    ? `${showYear ? `© ${year} ` : ""}${copyrightText}`
    : `© ${year} ${brandName}. All rights reserved.`;

  if (layout === "minimal") {
    return (
      <footer
        style={{
          background: isDark ? "#0f172a" : "#fff",
          color: isDark ? "#fff" : "var(--color-text)",
          borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "var(--color-border)"}`,
          padding: "24px 0",
          fontFamily: "var(--font-family, Inter, sans-serif)",
        }}
      >
        <Container maxWidth="xl" padding="md">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "14px",
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {resolvedLogo && (
                <img
                  src={isDark ? resolvedLogoDark : resolvedLogo}
                  alt={brandName}
                  style={{ height: "28px", width: "auto" }}
                />
              )}
              <strong>{brandName}</strong>
            </div>
            <p style={{ margin: 0, opacity: 0.75, fontSize: "0.84rem" }}>
              {copyright}
            </p>
          </div>
        </Container>
      </footer>
    );
  }

  if (layout === "authantimate") {
    return (
      <footer
        style={{
          borderTop: "1px solid var(--color-border, #e2e8f0)",
          background: isDark ? "#070b1b" : "#fff",
          color: isDark ? "#fff" : "var(--color-text)",
          fontFamily: "var(--font-family, Inter, sans-serif)",
          padding: "60px 0 24px",
        }}
      >
        <Container maxWidth="xl" padding="md">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr 1fr 1.2fr",
              gap: "24px",
              marginBottom: "30px",
            }}
          >
            <div>
              {resolvedLogo && (
                <img
                  src={isDark ? resolvedLogoDark : resolvedLogo}
                  alt={brandName}
                  style={{ height: "34px", width: "auto" }}
                />
              )}
              <p
                style={{
                  color: isDark
                    ? "rgba(255,255,255,0.72)"
                    : "var(--color-muted)",
                  lineHeight: 1.7,
                  marginTop: "12px",
                }}
              >
                {tagline ||
                  "A polished website experience built with reusable sections."}
              </p>
            </div>
            {columns.slice(0, 2).map((col, idx) => (
              <div key={idx}>
                <p
                  style={{
                    margin: "0 0 10px",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    textTransform: "uppercase",
                    opacity: 0.7,
                  }}
                >
                  {col.title}
                </p>
                {col.links.map((link, li) => (
                  <a
                    key={li}
                    href={link.href}
                    style={{
                      display: "block",
                      textDecoration: "none",
                      color: isDark
                        ? "rgba(255,255,255,0.82)"
                        : "var(--color-text)",
                      marginBottom: "7px",
                      fontSize: "0.9rem",
                    }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
            <div>
              <p
                style={{
                  margin: "0 0 10px",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  textTransform: "uppercase",
                  opacity: 0.7,
                }}
              >
                Newsletter
              </p>
              <div style={{ display: "flex", gap: "8px" }}>
                <input
                  type="text"
                  placeholder={newsletterPlaceholder || "Email address"}
                  style={{
                    flex: 1,
                    borderRadius: "9999px",
                    border: "1px solid var(--color-border)",
                    padding: "10px 12px",
                    background: isDark ? "#0f172a" : "#fff",
                    color: isDark ? "#fff" : "var(--color-text)",
                  }}
                />
                <button
                  type="button"
                  style={{
                    borderRadius: "9999px",
                    border: "none",
                    background: "var(--color-primary)",
                    color: "var(--color-primary-fg)",
                    padding: "10px 14px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Go
                </button>
              </div>
            </div>
          </div>
          <div
            style={{
              borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "var(--color-border)"}`,
              paddingTop: "16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <p style={{ margin: 0, fontSize: "0.82rem", opacity: 0.65 }}>
              {copyright}
            </p>
            {socialLinks.length > 0 && (
              <div style={{ display: "flex", gap: "8px" }}>
                {socialLinks.map((s, idx) => (
                  <a
                    key={idx}
                    href={s.href}
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "8px",
                      border: `1px solid ${isDark ? "rgba(255,255,255,0.2)" : "var(--color-border)"}`,
                      color: isDark ? "#fff" : "var(--color-text)",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                    }}
                  >
                    {socialIcons[s.platform] ??
                      s.platform.charAt(0).toUpperCase()}
                  </a>
                ))}
              </div>
            )}
          </div>
        </Container>
      </footer>
    );
  }

  const sectionStyle: React.CSSProperties = {
    backgroundColor: isDark
      ? "var(--color-primary, #1a1a2e)"
      : "var(--color-background, #fff)",
    color: isDark ? "#ffffff" : "var(--color-text, #0f172a)",
    padding: "64px 0 32px",
    fontFamily: "var(--font-family, Inter, sans-serif)",
    borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "var(--color-border, #e2e8f0)"}`,
  };

  const topRowStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns:
      columns.length > 0 ? `1fr repeat(${columns.length}, auto)` : "1fr",
    gap: "48px",
    marginBottom: "48px",
  };

  return (
    <footer style={sectionStyle}>
      <Container maxWidth="xl" padding="md">
        <div style={topRowStyle}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {resolvedLogo && (
              <img
                src={isDark ? resolvedLogoDark : resolvedLogo}
                alt={brandName || "Logo"}
                style={{
                  height: "48px",
                  objectFit: "contain",
                  marginBottom: "8px",
                  borderRadius: "4px",
                  alignSelf: "flex-start",
                }}
              />
            )}
            <p
              style={{
                fontSize: "1.25rem",
                fontWeight: 800,
                margin: 0,
                color: isDark ? "#ffffff" : "var(--color-text, #0f172a)",
              }}
            >
              {brandName}
            </p>
            {tagline && (
              <p
                style={{
                  fontSize: "0.875rem",
                  opacity: 0.65,
                  margin: 0,
                  maxWidth: "240px",
                  lineHeight: "1.6",
                }}
              >
                {tagline}
              </p>
            )}
          </div>
          {columns.map((col, idx) => (
            <div key={idx}>
              <p
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  opacity: 0.6,
                  margin: "0 0 16px 0",
                }}
              >
                {col.title}
              </p>
              {col.links.map((link, li) => (
                <a
                  key={li}
                  href={link.href}
                  style={{
                    display: "block",
                    fontSize: "0.9375rem",
                    color: isDark
                      ? "rgba(255,255,255,0.8)"
                      : "var(--color-text, #0f172a)",
                    textDecoration: "none",
                    marginBottom: "8px",
                    opacity: 0.8,
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div
          style={{
            borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "var(--color-border, #e2e8f0)"}`,
            paddingTop: "24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <p style={{ fontSize: "0.8125rem", opacity: 0.55, margin: 0 }}>
            {copyright}
          </p>
          {socialLinks.length > 0 && (
            <div style={{ display: "flex", gap: "12px" }}>
              {socialLinks.map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "var(--radius-md, 8px)",
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.2)" : "var(--color-border, #e2e8f0)"}`,
                    backgroundColor: "transparent",
                    color: isDark ? "#ffffff" : "var(--color-text, #0f172a)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  {socialIcons[s.platform] ??
                    s.platform.charAt(0).toUpperCase()}
                </a>
              ))}
            </div>
          )}
        </div>
      </Container>
    </footer>
  );
}
