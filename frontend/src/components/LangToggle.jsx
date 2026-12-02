import { useLang } from "@/lib/LangContext";

export default function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-switch" data-testid="lang-toggle" role="group" aria-label="Language">
      <div className="knob" style={{ transform: lang === "en" ? "translateX(0)" : "translateX(100%)" }} />
      <span
        className={`opt ${lang === "en" ? "active" : ""}`}
        onClick={() => setLang("en")}
        data-testid="lang-en-button"
      >
        EN
      </span>
      <span
        className={`opt ${lang === "id" ? "active" : ""}`}
        onClick={() => setLang("id")}
        data-testid="lang-id-button"
      >
        ID
      </span>
    </div>
  );
}
