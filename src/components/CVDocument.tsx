import React from "react";
import { Document, Page, Text, View, StyleSheet, Link } from "@react-pdf/renderer";
import { Translation } from "../i18n/types";
import { CV, CV_CONTACT, CV_NAME, CVEntry, CVLang } from "../data/cv";

// One A4 page, nothing below 12 pt.
const SANS = "Helvetica";
const BOLD = "Helvetica-Bold";

const INK = "#111111";
const MUTED = "#4a4a4a";
const ACCENT = "#1f3a5f";

const BODY = 12;

const s = StyleSheet.create({
  page: {
    backgroundColor: "#ffffff",
    paddingTop: 32,
    paddingBottom: 28,
    paddingHorizontal: 40,
    fontFamily: SANS,
    fontSize: BODY,
    color: INK,
    lineHeight: 1.22,
  },

  name: { fontSize: 22, fontFamily: BOLD, color: INK, lineHeight: 1.1, marginBottom: 4 },
  headline: { fontSize: BODY, color: ACCENT, fontFamily: BOLD, marginBottom: 3 },
  contact: { fontSize: BODY, color: MUTED, marginBottom: 8 },
  link: { color: MUTED, textDecoration: "none" },
  profile: { fontSize: BODY, marginBottom: 2 },

  sectionTitle: {
    fontSize: BODY,
    fontFamily: BOLD,
    color: ACCENT,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginTop: 9,
    paddingBottom: 2,
    marginBottom: 4,
    borderBottomWidth: 0.75,
    borderBottomColor: ACCENT,
  },

  entry: { marginBottom: 5 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  role: { fontSize: BODY, fontFamily: BOLD, flex: 1, paddingRight: 8 },
  dates: { fontSize: BODY, color: MUTED },
  place: { fontSize: BODY, color: MUTED, marginBottom: 1 },
  bullet: { flexDirection: "row", marginTop: 1 },
  dot: { width: 10, fontSize: BODY, color: ACCENT },
  bulletText: { flex: 1, fontSize: BODY },

  skillRow: { flexDirection: "row", marginBottom: 1 },
  skillLabel: { width: 150, fontSize: BODY, fontFamily: BOLD },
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
