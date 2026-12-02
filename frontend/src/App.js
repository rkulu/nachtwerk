import { useEffect, useState } from "react";
import "@/index.css";
import { scrollState } from "@/lib/scrollState";
import { LangProvider } from "@/lib/LangContext";
import ErrorBoundary from "@/components/ErrorBoundary";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Rail from "@/components/Rail";
import PowerPlantCanvas from "@/components/three/PowerPlantCanvas";
import Hero from "@/components/sections/Hero";
import Operator from "@/components/sections/Operator";
import Skills from "@/components/sections/Skills";
import Work from "@/components/sections/Work";
import Journey from "@/components/sections/Journey";
import Afterlight from "@/components/sections/Afterlight";

function App() {
  const [chapter, setChapter] = useState(0);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    scrollState.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollState.mobile = window.matchMedia("(max-width: 767px)").matches;

    const measure = () => {
      const vh = window.innerHeight;
      const doc = document.documentElement;
      const max = Math.max(doc.scrollHeight - vh, 1);
      const marks = [];
      for (let i = 1; i <= 6; i++) {
        const el = document.getElementById(`ch-0${i}`);
        if (!el) {
          marks.push((i - 1) / 5);
          continue;
        }
        const center = el.offsetTop + el.offsetHeight / 2 - vh / 2;
        marks.push(Math.min(Math.max(center / max, 0), 1));
      }
      marks[0] = 0;
      marks[5] = Math.min(Math.max((doc.scrollHeight - vh - vh * 0.35) / max, 0), 1);
      scrollState.marks = marks;
    };

    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const t = Math.min(Math.max(window.scrollY / max, 0), 1);
      scrollState.t = t;
      const marks = scrollState.marks;
      let c = 0;
      for (let i = 0; i < marks.length; i++) if (t >= marks[i] - 0.012) c = i;
      setChapter((prev) => (prev === c ? prev : c));
    };

    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    const settle = setTimeout(measure, 1200);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      clearTimeout(settle);
    };
  }, []);

  const jump = (i) => {
    const el = document.getElementById(`ch-0${i + 1}`);
    if (el) el.scrollIntoView({ behavior: scrollState.reduced ? "auto" : "smooth" });
  };

  return (
    <LangProvider>
      <div className="relative bg-[#070A0D]">
        <Loader ready={sceneReady} />
        <ErrorBoundary fallback={null}>
          <PowerPlantCanvas onReady={() => setSceneReady(true)} />
        </ErrorBoundary>
        <div className="vignette" />
        <div className="grain-overlay" />
        <Nav chapter={chapter} onJump={jump} />
        <Rail chapter={chapter} onJump={jump} />
        <main className="relative z-10">
          <Hero />
          <Operator />
          <Skills />
          <Work />
          <Journey />
          <Afterlight />
        </main>
      </div>
    </LangProvider>
  );
}

export default App;
