import React from "react";
import { CV, CV_CONTACT, CV_NAME, CVEntry, CVLang } from "../data/cv";

// On-page preview of the CV. Mirrors CVDocument (the PDF): same data, same
// hierarchy, 12 pt body (16px at screen scale).

const INK = "#111111";
const MUTED = "#4a4a4a";
const ACCENT = "#1f3a5f";
const BODY = "16px";

const base: React.CSSProperties = {
  fontFamily: 'Helvetica, Arial, "Liberation Sans", sans-serif',
  fontSize: BODY,
  color: INK,
  lineHeight: 1.22,
  backgroundColor: "#fff",
};

const SectionHead: React.FC<{ title: string }> = ({ title }) => (
  <p
    style={{
      margin: "12px 0 5px",
      paddingBottom: "3px",
      borderBottom: `1px solid ${ACCENT}`,
      color: ACCENT,
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
    }}
  >
    {title}
  </p>
);

const Entry: React.FC<{ e: CVEntry }> = ({ e }) => (
  <div style={{ marginBottom: "7px" }}>
    <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
      <span style={{ fontWeight: 700 }}>{e.role}</span>
      <span style={{ color: MUTED, flexShrink: 0 }}>{e.dates}</span>
    </div>
    <div style={{ color: MUTED }}>{e.place}</div>
    <ul style={{ margin: "1px 0 0", padding: 0, listStyle: "none" }}>
      {e.bullets.map((b, i) => (
        <li key={i} style={{ display: "flex", marginTop: "1px" }}>
          <span aria-hidden="true" style={{ width: "13px", flexShrink: 0, color: ACCENT }}>•</span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  </div>
);

interface Props { lang: CVLang; padding?: number }

export const CVHTMLDocument: React.FC<Props> = ({ lang, padding = 42 }) => {
  const d = CV[lang];
  const link: React.CSSProperties = { color: MUTED, textDecoration: "none" };

  return (
    <div style={{ ...base, padding: `${padding}px ${Math.round(padding * 1.25)}px` }}>
      <p style={{ margin: "0 0 5px", fontSize: "29px", fontWeight: 700, lineHeight: 1.1 }}>{CV_NAME}</p>
      <p style={{ margin: "0 0 4px", color: ACCENT, fontWeight: 700 }}>{d.headline}</p>
      <p style={{ margin: "0 0 10px", color: MUTED }}>
        {CV_CONTACT.phone}
        {"  ·  "}
        <a href={`mailto:${CV_CONTACT.email}`} style={link}>{CV_CONTACT.email}</a>
        {"  ·  "}
        <a href={`https://${CV_CONTACT.linkedin}`} style={link}>{CV_CONTACT.linkedin}</a>
        {"  ·  "}
        <a href={`https://${CV_CONTACT.web}`} style={link}>{CV_CONTACT.web}</a>
      </p>
      <p style={{ margin: 0 }}>{d.profile}</p>

      <SectionHead title={d.sections.experience} />
      {d.experience.map((e, i) => <Entry key={i} e={e} />)}

      <SectionHead title={d.sections.education} />
      {d.education.map((e, i) => <Entry key={i} e={e} />)}

      <SectionHead title={d.sections.skills} />
      {d.skills.map((sk, i) => (
        <div key={i} style={{ display: "flex", marginBottom: "1px" }}>
          <span style={{ width: "200px", flexShrink: 0, fontWeight: 700 }}>{sk.label}</span>
          <span>{sk.value}</span>
        </div>
      ))}

      <SectionHead title={d.sections.other} />
      <p style={{ margin: 0 }}>{d.other}</p>
    </div>
  );
};
