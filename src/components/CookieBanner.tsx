import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export const COOKIE_CONSENT_KEY = "vollmer-cookie-consent";
export const OPEN_COOKIE_SETTINGS_EVENT = "vollmer-open-cookie-settings";

type ConsentChoice = "accepted" | "declined";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const updateAnalyticsConsent = (granted: boolean) => {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("consent", "update", {
    analytics_storage: granted ? "granted" : "denied",
  });
};

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const consent = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      if (consent === "accepted") {
        updateAnalyticsConsent(true);
      } else if (consent === "declined") {
        updateAnalyticsConsent(false);
      } else {
        const t = window.setTimeout(() => setVisible(true), 600);
        return () => window.clearTimeout(t);
      }
    } catch {
      const t = window.setTimeout(() => setVisible(true), 600);
      return () => window.clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const openSettings = () => setVisible(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
  }, []);

  const handleChoice = (value: ConsentChoice) => {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
    } catch {
      // localStorage kann blockiert sein — Consent Mode trotzdem aktualisieren
    }
    updateAnalyticsConsent(value === "accepted");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie-Hinweis"
      className="fixed bottom-0 left-0 right-0 z-[100] bg-background/95 backdrop-blur-sm border-t border-border shadow-lg"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 py-4 md:py-5 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
        <p className="font-serif text-sm md:text-base text-foreground leading-relaxed flex-1">
          Diese Website speichert technisch notwendige Daten für den Betrieb und — nur mit Ihrer Einwilligung —
          optionale Cookies bzw. Speicher von Google Analytics zur Reichweitenmessung. Weitere Informationen finden
          Sie in unserer{" "}
          <Link to="/datenschutz" className="text-primary hover:underline">
            Datenschutzerklärung
          </Link>
          .
        </p>
        <div className="flex gap-3 w-full md:w-auto shrink-0">
          <button
            onClick={() => handleChoice("declined")}
            className="flex-1 md:flex-none font-display text-xs sm:text-sm uppercase tracking-wide px-4 sm:px-5 py-2.5 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            Ablehnen
          </button>
          <button
            onClick={() => handleChoice("accepted")}
            className="flex-1 md:flex-none font-display text-xs sm:text-sm uppercase tracking-wide px-4 sm:px-5 py-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Akzeptieren
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
