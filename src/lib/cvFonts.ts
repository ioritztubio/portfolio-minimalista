// Registers Geist for the PDF CV. react-pdf reads static TTF/WOFF files, not the
// variable WOFF2 the site uses, so the PDF gets its own copies (latin subset:
// covers Spanish and Basque accents, en dash and bullet).
import { Font } from "@react-pdf/renderer";
import regular from "@fontsource/geist/files/geist-latin-400-normal.woff?url";
import semibold from "@fontsource/geist/files/geist-latin-600-normal.woff?url";

Font.register({
  family: "Geist",
  fonts: [
    { src: regular, fontWeight: 400 },
    { src: semibold, fontWeight: 600 },
  ],
});

// Keep words whole: react-pdf otherwise splits them at arbitrary points.
Font.registerHyphenationCallback((word) => [word]);
