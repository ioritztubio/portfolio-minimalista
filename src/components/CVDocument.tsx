import React from "react";
import { Document, Page, Text, View, StyleSheet, Link } from "@react-pdf/renderer";
import { Translation } from "../i18n/types";
import { CV, CV_CONTACT, CV_NAME, CVEntry, CVLang } from "../data/cv";

// One A4 page, nothing below 12 pt.
// Geist, the site's typeface. Registered in src/lib/cvFonts.ts (static WOFF files,
// since react-pdf cannot read the variable font the site uses).
const SANS = "Geist";
const BOLD = 600;

// Same monochrome as the site: ink, a secondary grey and a hairline. No accent hue.
const INK = "#0E0E10";
const MUTED = "#45454B";
const LINE = "#D0D0D6";

const BODY = 12;

const s = StyleSheet.create({
  page: {
    backgroundColor: "#ffffff",
    paddingTop: 28,
    paddingBottom: 28,
    paddingHorizontal: 34,
    fontFamily: SANS,
    fontSize: BODY,
    color: INK,
    lineHeight: 1.2,
  },

  name: { fontSize: 24, fontWeight: BOLD, color: INK, lineHeight: 1.05, letterSpacing: -0.2, marginBottom: 5 },
  headline: { fontSize: BODY, color: INK, marginBottom: 2 },
  contact: { fontSize: BODY, color: MUTED, marginBottom: 10 },
  link: { color: MUTED, textDecoration: "none" },
  profile: { fontSize: BODY, marginBottom: 2 },

  sectionTitle: {
    fontSize: BODY,
    fontWeight: BOLD,
    color: INK,
    letterSpacing: -0.1,
    marginTop: 8,
    paddingTop: 6,
    marginBottom: 4,
    borderTopWidth: 0.5,
    borderTopColor: LINE,
  },

  entry: { marginBottom: 5 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  role: { fontSize: BODY, fontWeight: BOLD, flex: 1, paddingRight: 8, letterSpacing: -0.1 },
  dates: { fontSize: BODY, color: MUTED },
  place: { fontSize: BODY, color: MUTED, marginBottom: 1 },
  bullet: { flexDirection: "row", marginTop: 1 },
  dot: { width: 10, fontSize: BODY, color: MUTED },
  bulletText: { flex: 1, fontSize: BODY },

  skillRow: { flexDirection: "row", marginBottom: 1 },
  skillLabel: { width: 150, fontSize: BODY, color: MUTED },
  skillValue: { flex: 1, fontSize: BODY },
});

const Entry: React.FC<{ e: CVEntry }> = ({ e }) => (
  <View style={s.entry} wrap={false}>
    <View style={s.row}>
      <Text style={s.role}>{e.role}</Text>
      <Text style={s.dates}>{e.dates}</Text>
    </View>
    <Text style={s.place}>{e.place}</Text>
    {e.bullets.map((b, i) => (
      <View key={i} style={s.bullet}>
        <Text style={s.dot}>•</Text>
        <Text style={s.bulletText}>{b}</Text>
      </View>
    ))}
  </View>
);

export const CVDocument: React.FC<{ t: Translation }> = ({ t }) => {
  const lang: CVLang = t.lang === "es" || t.lang === "eu" ? "es" : "en";
  const d = CV[lang];

  return (
    <Document
      title={`CV · ${CV_NAME}`}
      author={CV_NAME}
      subject={lang === "es" ? "Currículum" : "Curriculum Vitae"}
      language={lang}
    >
      <Page size="A4" style={s.page}>
        <Text style={s.name}>{CV_NAME}</Text>
        <Text style={s.headline}>{d.headline}</Text>
        <Text style={s.contact}>
          {CV_CONTACT.phone}
          {"  ·  "}
          <Link src={`mailto:${CV_CONTACT.email}`} style={s.link}>{CV_CONTACT.email}</Link>
          {"  ·  "}
          <Link src={`https://${CV_CONTACT.linkedin}`} style={s.link}>{CV_CONTACT.linkedin}</Link>
          {"  ·  "}
          <Link src={`https://${CV_CONTACT.web}`} style={s.link}>{CV_CONTACT.web}</Link>
        </Text>
        <Text style={s.profile}>{d.profile}</Text>

        <Text style={s.sectionTitle}>{d.sections.experience}</Text>
        {d.experience.map((e, i) => <Entry key={i} e={e} />)}

        <Text style={s.sectionTitle}>{d.sections.education}</Text>
        {d.education.map((e, i) => <Entry key={i} e={e} />)}

        <Text style={s.sectionTitle}>{d.sections.skills}</Text>
        {d.skills.map((sk, i) => (
          <View key={i} style={s.skillRow}>
            <Text style={s.skillLabel}>{sk.label}</Text>
            <Text style={s.skillValue}>{sk.value}</Text>
          </View>
        ))}

        <Text style={s.sectionTitle}>{d.sections.other}</Text>
        <Text style={s.profile}>{d.other}</Text>
      </Page>
    </Document>
  );
};
