import { useEffect, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type HeroSlide = {
  image: string;
  imageJpg?: string;
  alt: string;
  width?: number;
  height?: number;
  lines: string[];
};

type Position = {
  xPct: number;
  yPct: number;
  fontScale: number;
};

// Feste Positionen pro Slide (Desktop). Auf Mobile wird zentriert + gepolstert.
const slidePositions: Record<number, Position> = {
  0: { xPct: 32, yPct: 28, fontScale: 0.85 },
  1: { xPct: 50, yPct: 17, fontScale: 0.85 },
  2: { xPct: 50, yPct: 18, fontScale: 0.85 },
  3: { xPct: 50, yPct: 18, fontScale: 0.85 },
  4: { xPct: 50, yPct: 18, fontScale: 0.85 },
};

// object-position Desktop: Landschaftsfotos so halten, dass Personen/Küchen im Bild bleiben
const slideObjectPositionsDesktop: Record<number, string> = {
  0: "62% 35%",
  1: "center 40%",
  2: "center 45%",
  3: "center 40%",
  4: "center 45%",
};

// Mobile: Slide 1 (Index 0) — Person rechts, Kopf nahe am oberen Bildrand;
// object-position top + etwas nach rechts, damit Kopf inkl. Luft darüber sichtbar bleibt.
const slideObjectPositionsMobile: Record<number, string> = {
  0: "72% top",
  1: "center 40%",
  2: "center 45%",
  3: "center 40%",
  4: "center 45%",
};

const defaultPosition: Position = { xPct: 50, yPct: 50, fontScale: 1 };

const HeroSlider = ({ slides, intervalMs = 6000 }: { slides: HeroSlide[]; intervalMs?: number }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setCurrentSlide((p) => (p + 1) % slides.length), intervalMs);
    return () => clearInterval(t);
  }, [slides.length, intervalMs]);

  const getPos = (i: number): Position => slidePositions[i] ?? defaultPosition;

  return (
    <section
      id="home"
      // Mobile: unter dem fixed Header (h-16) starten, sonst liegt der Kopf von Slide 1 unter der Nav.
      // Etwas höheres Seitenverhältnis als 4/3, damit Kopf + Luft darüber Platz haben.
      className="relative mt-16 aspect-[3/4] max-h-[70svh] w-full overflow-hidden md:mt-0 md:aspect-auto md:max-h-none md:h-screen"
    >
      {slides.map((slide, i) => {
        const p = getPos(i);
        const isActive = i === currentSlide;
        const objectPosition =
          (isDesktop ? slideObjectPositionsDesktop[i] : slideObjectPositionsMobile[i]) ?? "center center";
        // Slide 1 mobil: Text tiefer, damit er den Kopf nicht verdeckt
        const mobileTextTop = i === 0 ? "top-[62%]" : "top-[36%]";
        return (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${isActive ? "opacity-100" : "opacity-0"}`}
            aria-hidden={!isActive}
          >
            <picture>
              <source srcSet={slide.image} type="image/webp" />
              <img
                src={slide.imageJpg || slide.image}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                className="h-full w-full object-cover"
                style={{ objectPosition }}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                {...(i === 0 ? ({ fetchpriority: "high" } as Record<string, string>) : {})}
              />
            </picture>

            {/* Mobile: inset + zentriert (kein translateX, kein off-screen left).
                Desktop: bisherige %-Position mit translate(-50%, -50%). */}
            <div
              className={`absolute z-[1] left-4 right-4 ${mobileTextTop} max-w-full -translate-y-1/2 px-2 text-center
                         md:left-[var(--hero-x)] md:right-auto md:top-[var(--hero-y)] md:w-[90%] md:max-w-5xl
                         md:-translate-x-1/2 md:-translate-y-1/2 md:px-6`}
              style={
                {
                  "--hero-x": `${p.xPct}%`,
                  "--hero-y": `${p.yPct}%`,
                  fontSize: `${p.fontScale}em`,
                } as CSSProperties
              }
            >
              {slide.lines.map((line, j) => (
                <h2
                  key={j}
                  className="font-display break-words text-[clamp(1.05rem,4.6vw,1.35rem)] font-normal leading-snug text-black drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)] sm:text-3xl sm:leading-tight md:text-5xl lg:text-6xl"
                >
                  {line}
                </h2>
              ))}
            </div>
          </div>
        );
      })}

      {slides.length > 1 && (
        <>
          <button
            onClick={() => setCurrentSlide((p) => (p - 1 + slides.length) % slides.length)}
            className="absolute left-1 top-[58%] z-[2] -translate-y-1/2 p-1 text-white/80 hover:text-white sm:left-6 md:top-1/2"
            aria-label="Vorheriger Slide"
          >
            <ChevronLeft className="h-7 w-7 sm:h-12 sm:w-12" />
          </button>
          <button
            onClick={() => setCurrentSlide((p) => (p + 1) % slides.length)}
            className="absolute right-1 top-[58%] z-[2] -translate-y-1/2 p-1 text-white/80 hover:text-white sm:right-6 md:top-1/2"
            aria-label="Nächster Slide"
          >
            <ChevronRight className="h-7 w-7 sm:h-12 sm:w-12" />
          </button>
        </>
      )}

      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2 sm:bottom-8">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-2.5 w-2.5 rounded-full transition-colors sm:h-3 sm:w-3 ${
              i === currentSlide ? "bg-primary" : "bg-white/50"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
