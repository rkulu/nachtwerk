import { createContext, useContext, useEffect, useState } from "react";
import { T } from "@/data/portfolio";

const LangContext = createContext(null);

const DOC = {
  en: {
    lang: "en",
    title: "Ridwan Y. Kulu | Backend Developer & DCS Operator",
    description:
      "Ridwan Y. Kulu is a backend developer and DCS turbine operator in Gorontalo, Indonesia. Explore APIs, databases, DevOps, selected work, and the journey between code and power.",
  },
  id: {
    lang: "id",
    title: "Ridwan Y. Kulu | Backend Developer & Operator DCS",
    description:
      "Ridwan Y. Kulu adalah backend developer dan operator turbin DCS di Gorontalo, Indonesia. Jelajahi API, database, DevOps, karya terpilih, dan perjalanan antara kode dan daya.",
  },
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const doc = DOC[lang];
    document.documentElement.lang = doc.lang;
    document.title = doc.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", doc.description);
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t: T[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
