import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { clearCheckoutIntent, loadCheckoutIntent } from "@/lib/checkoutIntent";
import { consumeRoleRedirect } from "@/lib/postLoginRedirect";
import { getLangPref } from "@/lib/langPref";
import { GAAS_FAQ } from "@shared/seo-content";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { MarketBrand, MarketOpenChip } from "@/components/market";

/**
 * Home fusionnée : design « place de marché » (handoff 7a/7b) + exigences SEO
 * du lot 3 — H1/h2 sémantiques, contenu indexable français, maillage vers la
 * page pilier et les satellites, SSR-safe pour le prérendu (scripts/prerender.ts).
 * Véracité : aucun prix, délai, SLA ni lieu d'hébergement chiffré sur cette page.
 * server/seed.ts est un catalogue de démonstration, fictif ; seules les offres
 * publiées (offers.list, lu dans le tunnel) portent ces données.
 */

const HOW_IT_WORKS = [
  { num: "01", title: "Décrivez", text: "GPU, région, budget, durée : votre workload en 2 minutes." },
  {
    num: "02",
    title: "Comparez",
    text: "Jusqu'à 3 offres chiffrées côte à côte : meilleur rapport qualité/prix, plus rapide, moins chère.",
  },
  { num: "03", title: "Provisionnez", text: "Paiement sécurisé et mise en service selon le délai affiché sur l'option." },
];

function utcNow(): string {
  const d = new Date();
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

// Redirects that can fire when landing on "/" (in priority order):
//   1. a checkout interrupted by login → resume it (authenticated, takes precedence);
//   2. a fresh explicit login (flag armed by the login buttons) → route by role;
//   3. a sticky English preference → keep the visitor on the English home (/en).
// A logged-in FR visitor simply browsing "/" triggers none.
// Kept in a client-only child because useAuth/localStorage run during render,
// which would crash the build-time prerender (see scripts/prerender.ts).
function HomeRedirect() {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    const intent = loadCheckoutIntent();
    if (isAuthenticated && intent) {
      clearCheckoutIntent();
      consumeRoleRedirect(); // checkout wins; discard any armed role redirect
      setLocation(`/checkout?offerId=${intent.offerId}&leadId=${intent.leadId}`);
      return;
    }
    if (isAuthenticated && consumeRoleRedirect()) {
      setLocation(user?.role === "admin" ? "/admin" : "/dashboard");
      return;
    }
    // Sticky language: a visitor who chose English (or entered via an /en page)
    // is kept on the English home. Keyed on an explicit stored choice only, so
    // crawlers (no storage) stay on the French canonical — no SEO auto-redirect.
    if (!intent && getLangPref() === "en") {
      setLocation("/en");
    }
  }, [loading, isAuthenticated, user, setLocation]);

  return null;
}

export default function Home() {
  const [, setLocation] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const clock = utcNow();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {mounted && <HomeRedirect />}

      {/* Chrome */}
      <div className="mx-auto flex h-[60px] max-w-[1240px] items-center justify-between px-5 md:px-10">
        <MarketBrand size={22} />
        <div className="hidden md:flex items-center gap-[26px]">
          <a href="#comment" className="text-[13.5px] text-muted-foreground transition-colors hover:text-foreground">
            Comment ça marche
          </a>
          <Link
            href="/gpu-as-a-service/"
            className="text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
          >
            Guide GPU as a Service
          </Link>
          <button
            onClick={() => setLocation("/login")}
            className="text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
          >
            Mon compte
          </button>
          <LanguageSwitcher />
          <span className="font-mono text-[11.5px] tracking-[.08em] text-muted-foreground">{clock} UTC</span>
          <MarketOpenChip />
        </div>
        {/* Mobile: 48×48 burger target */}
        <button
          className="flex h-12 w-12 items-center justify-center md:hidden"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(v => !v)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="flex flex-col border-b border-border/60 px-5 pb-4 md:hidden"
        >
          <a
            href="#comment"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-12 items-center text-[14px] text-muted-foreground"
          >
            Comment ça marche
          </a>
          <Link
            href="/gpu-as-a-service/"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-12 items-center text-[14px] text-muted-foreground"
          >
            Guide GPU as a Service
          </Link>
          <button
            onClick={() => {
              setMenuOpen(false);
              setLocation("/login");
            }}
            className="flex min-h-12 items-center text-[14px] text-muted-foreground"
          >
            Mon compte
          </button>
          <div className="flex min-h-12 items-center">
            <LanguageSwitcher />
          </div>
          <div className="py-2">
            <MarketOpenChip />
          </div>
        </div>
      )}

      {/* Hero */}
      <div className="relative mx-auto max-w-[1240px] overflow-hidden px-5 pb-11 pt-10 md:px-10 md:pt-16">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 45%,transparent 25%,var(--background) 80%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 45% 55% at 25% 45%,color-mix(in oklch, var(--accent) 8%, transparent),transparent 70%)",
          }}
        />

        <span className="relative block font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-accent">
          Place de marché GPU européenne · Hébergement UE · RGPD
        </span>
        <div className="relative mt-5 grid items-end gap-6 md:grid-cols-[1.45fr_0.55fr] md:gap-12">
          <h1 className="m-0">
            <span className="block text-[42px] font-extrabold uppercase leading-none tracking-[-0.04em] md:text-[68px]">
              GPU as a Service :
            </span>
            <span className="block text-[42px] font-extrabold uppercase leading-[1.08] tracking-[-0.04em] text-accent md:text-[68px]">
              comparez le catalogue disponible.
            </span>
          </h1>
          <p className="m-0 pb-1.5 text-[14.5px] leading-[1.65] text-muted-foreground [text-wrap:pretty]">
            DatacenterMarket ne possède pas les GPU. Décrivez votre workload et comparez les
            configurations européennes actuellement référencées, selon leur prix, leur SLA et
            leur délai indicatif de mise en service.
          </p>
        </div>
      </div>

      {/* CTA bar */}
      <div className="mx-auto max-w-[1240px] px-5 pb-13 md:px-10">
        <button
          onClick={() => setLocation("/workload")}
          className="glow-accent flex w-full flex-col items-center justify-between gap-2 rounded-xl bg-accent px-[30px] py-[22px] text-accent-foreground transition-transform active:scale-[0.99] md:flex-row md:gap-0"
        >
          <span className="text-[18px] font-bold tracking-[-0.01em] md:text-[20px]">
            Demander de la capacité →
          </span>
          <span className="font-mono text-[11px] font-semibold tracking-[.1em] md:text-[12.5px]">
            DEVIS EN ~2 MIN · DÉLAI AFFICHÉ PAR OPTION
          </span>
        </button>
      </div>

      {/* How it works */}
      <div id="comment" className="border-t border-border/50">
        <div className="mx-auto max-w-[1240px] px-5 py-13 md:px-10">
          <h2 className="mb-[26px] font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-accent">
            Comment ça marche
          </h2>
          <div className="grid gap-[22px] md:grid-cols-3">
            {HOW_IT_WORKS.map(s => (
              <div
                key={s.num}
                className="flex min-h-12 flex-col gap-2.5 rounded-[10px] border border-border p-6 transition-colors hover:border-accent/50"
              >
                <span className="font-mono text-[26px] font-bold text-accent">{s.num}</span>
                <h3 className="text-[16px] font-semibold uppercase tracking-[.02em]">{s.title}</h3>
                <span className="text-[13.5px] leading-[1.6] text-muted-foreground">{s.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Repères SEO : gammes, tarifs, souveraineté */}
      <div className="border-t border-border/50">
        <div className="mx-auto max-w-[1240px] px-5 pb-14 pt-13 md:px-10">
          <h2 className="mb-[26px] font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-accent">
            Location GPU : gammes, tarifs, souveraineté
          </h2>
          <div className="grid gap-[22px] md:grid-cols-3">
            <div className="flex flex-col gap-2.5 rounded-[10px] border border-border p-6">
              <h3 className="text-[16px] font-semibold uppercase tracking-[.02em]">Gammes GPU</h3>
              <p className="m-0 text-[13.5px] leading-[1.6] text-muted-foreground">
                H100 et A100 80 Go, L40S 48 Go (inférence), RTX 4090 24 Go (R&amp;D) en
                configurations dédiées, selon les options actuellement publiées.{" "}
                <Link href="/gpu-as-a-service/" className="text-accent hover:underline">
                  Lire le guide GPU as a Service
                </Link>
              </p>
            </div>
            <div className="flex flex-col gap-2.5 rounded-[10px] border border-border p-6">
              <h3 className="text-[16px] font-semibold uppercase tracking-[.02em]">Tarifs</h3>
              <p className="m-0 text-[13.5px] leading-[1.6] text-muted-foreground">
                Chaque offre publiée affiche sa mensualité. Pour comparer deux offres, ramenez-les à
                un même prix par GPU et par heure.{" "}
                <Link href="/gpu-as-a-service/prix-location-gpu/" className="text-accent hover:underline">
                  Comparer les prix GPU en €/GPU/h
                </Link>
              </p>
            </div>
            <div className="flex flex-col gap-2.5 rounded-[10px] border border-border p-6">
              <h3 className="text-[16px] font-semibold uppercase tracking-[.02em]">Souveraineté &amp; RGPD</h3>
              <p className="m-0 text-[13.5px] leading-[1.6] text-muted-foreground">
                Catalogue 100 % hébergé dans l'UE ; la localisation est affichée sur chaque offre.{" "}
                <Link href="/gpu-as-a-service/gpu-souverain-france/" className="text-accent hover:underline">
                  Découvrir le GPU souverain en France
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ (parité avec la landing EN — mêmes questions que la page pilier) */}
      <div className="border-t border-border/50">
        <div className="mx-auto max-w-[900px] px-5 pb-16 pt-13 md:px-10">
          <h2 className="mb-6 font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-accent">
            Questions fréquentes
          </h2>
          <div className="flex flex-col divide-y divide-border/70 overflow-hidden rounded-xl border border-border">
            {GAAS_FAQ.map(item => (
              <div key={item.question} className="flex flex-col gap-2 p-5">
                <h3 className="text-[15px] font-semibold">{item.question}</h3>
                <p className="m-0 text-[13.5px] leading-[1.6] text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-surface-sunken">
        <div className="mx-auto max-w-[1240px] px-5 pb-[34px] pt-11 md:px-10">
          <div className="mb-9 grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div className="flex flex-col gap-3">
              <MarketBrand size={20} />
              <span className="text-[12.5px] leading-[1.6] text-muted-foreground">
                Un service d'Anavim Advisory SAS
                <br />
                10 Rue du Colisée, 75008 Paris, France
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.12em] text-muted-foreground">
                GPU AS A SERVICE
              </span>
              <a href="/gpu-as-a-service/" className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">
                Le guide de la location GPU
              </a>
              <a href="/gpu-as-a-service/location-gpu/" className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">
                Location de GPU dédiés
              </a>
              <a href="/gpu-as-a-service/prix-location-gpu/" className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">
                Prix de location d'un GPU
              </a>
              <a href="/gpu-as-a-service/gpu-souverain-france/" className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">
                GPU souverain en France
              </a>
              <a href="/colocation-datacenter/" className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">
                Colocation datacenter
              </a>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.12em] text-muted-foreground">
                SOCIÉTÉ
              </span>
              <a
                href="https://www.anavim-advisory.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
              >
                À propos
              </a>
              <a
                href="https://www.anavim-advisory.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
              >
                Contact
              </a>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.12em] text-muted-foreground">
                LÉGAL
              </span>
              <a href="/privacy" className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">
                Confidentialité
              </a>
              <a href="/terms" className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">
                CGU
              </a>
              <a href="/legal" className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">
                Mentions légales
              </a>
            </div>
          </div>
          <div className="flex flex-col items-start justify-between gap-3 border-t border-border/50 pt-[22px] text-[12px] text-muted-foreground md:flex-row md:items-center">
            <span>© {new Date().getFullYear()} DatacenterMarket. Tous droits réservés.</span>
            <a
              href="https://www.anavim-advisory.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent transition-colors hover:text-accent/80"
            >
              En savoir plus sur Anavim Advisory →
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
