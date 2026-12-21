import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { MarketBrand } from "@/components/market";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { setLangPref } from "@/lib/langPref";
import { GAAS_FAQ_EN } from "@shared/seo-content";

/**
 * English landing (/en) — international SEO entry point, hreflang-linked to the
 * French home (/). SSR-safe (prerendered): no window/localStorage during render.
 * Copy is written natively in English. Accuracy: no price, lead time, SLA or hosting
 * site is quoted here. server/seed.ts is fictitious demo data; only published offers
 * (offers.list, read in the funnel) carry those figures.
 */

const HOW_IT_WORKS = [
  { num: "01", title: "Describe", text: "GPU, region, budget, duration — your workload in 2 minutes." },
  { num: "02", title: "Compare", text: "Up to 3 priced quotes side by side: best value, fastest, cheapest." },
  { num: "03", title: "Provision", text: "Secure payment and go-live on the lead time shown for the option." },
];

export default function LandingEn() {
  const [, setLocation] = useLocation();
  useEffect(() => setLangPref("en"), []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Chrome */}
      <div className="mx-auto flex h-[60px] max-w-[1240px] items-center justify-between px-5 md:px-10">
        <MarketBrand size={22} />
        <div className="flex items-center gap-[22px]">
          <Link href="/en/gpu-as-a-service" className="hidden text-[13.5px] text-muted-foreground transition-colors hover:text-foreground md:block">
            GPU as a Service guide
          </Link>
          <a href="#how" className="hidden text-[13.5px] text-muted-foreground transition-colors hover:text-foreground md:block">
            How it works
          </a>
          <LanguageSwitcher />
        </div>
      </div>

      {/* Hero */}
      <div className="mx-auto max-w-[1240px] px-5 pb-11 pt-10 md:px-10 md:pt-16">
        <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-accent">
          European GPU marketplace · EU-hosted · GDPR
        </span>
        <h1 className="m-0 mt-4">
          <span className="block text-[42px] font-extrabold uppercase leading-none tracking-[-0.04em] md:text-[64px]">
            GPU as a Service in Europe:
          </span>
          <span className="block text-[42px] font-extrabold uppercase leading-[1.08] tracking-[-0.04em] text-accent md:text-[64px]">
            compare the available catalogue.
          </span>
        </h1>
        <p className="m-0 mt-5 max-w-[680px] text-[15.5px] leading-[1.65] text-muted-foreground [text-wrap:pretty]">
          DatacenterMarket does not own the GPUs. Describe your workload and compare up to three
          published offers by price, SLA and indicative provisioning lead time.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() => setLocation("/workload")}
            className="glow-accent inline-flex items-center justify-center rounded-[10px] bg-accent px-6 py-[15px] text-[15px] font-bold text-accent-foreground transition-transform active:scale-[0.98]"
          >
            Request capacity →
          </button>
          <a
            href="#how"
            className="inline-flex items-center justify-center rounded-[10px] border border-border px-6 py-[15px] text-[15px] font-semibold text-foreground transition-colors hover:bg-input"
          >
            How it works
          </a>
        </div>
      </div>

      {/* How it works */}
      <div id="how" className="border-t border-border/50">
        <div className="mx-auto max-w-[1240px] px-5 py-13 md:px-10">
          <h2 className="mb-[26px] font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-accent">
            How it works
          </h2>
          <div className="grid gap-[22px] md:grid-cols-3">
            {HOW_IT_WORKS.map(s => (
              <div key={s.num} className="flex flex-col gap-2.5 rounded-[10px] border border-border p-6 transition-colors hover:border-accent/50">
                <span className="font-mono text-[26px] font-bold text-accent">{s.num}</span>
                <h3 className="text-[16px] font-semibold uppercase tracking-[.02em]">{s.title}</h3>
                <span className="text-[13.5px] leading-[1.6] text-muted-foreground">{s.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sovereignty */}
      <div className="border-t border-border/50">
        <div className="mx-auto max-w-[1240px] px-5 pb-14 pt-13 md:px-10">
          <h2 className="mb-[26px] font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-accent">
            EU sovereignty &amp; GDPR
          </h2>
          <div className="grid gap-[22px] md:grid-cols-3">
            <div className="flex flex-col gap-2.5 rounded-[10px] border border-border p-6">
              <h3 className="text-[16px] font-semibold uppercase tracking-[.02em]">EU-hosted</h3>
              <p className="m-0 text-[13.5px] leading-[1.6] text-muted-foreground">
                Every catalogue offer is hosted in the European Union, so your data and compute
                stay under EU jurisdiction.{" "}
                <Link href="/en/gpu-as-a-service/sovereign-gpu-europe/" className="text-accent hover:underline">
                  Explore sovereign GPU in Europe
                </Link>
              </p>
            </div>
            <div className="flex flex-col gap-2.5 rounded-[10px] border border-border p-6">
              <h3 className="text-[16px] font-semibold uppercase tracking-[.02em]">GDPR by design</h3>
              <p className="m-0 text-[13.5px] leading-[1.6] text-muted-foreground">
                Providers are vetted for GDPR compliance. Sovereign, single-country hosting can be
                sourced via a market call, subject to partner availability.{" "}
                <Link href="/en/gpu-as-a-service/" className="text-accent hover:underline">
                  Read the GPU-as-a-Service guide
                </Link>
              </p>
            </div>
            <div className="flex flex-col gap-2.5 rounded-[10px] border border-border p-6">
              <h3 className="text-[16px] font-semibold uppercase tracking-[.02em]">GPU range</h3>
              <p className="m-0 text-[13.5px] leading-[1.6] text-muted-foreground">
                H100 and A100 80 GB, L40S 48 GB (inference), RTX 4090 24 GB (R&amp;D), in dedicated
                configurations, depending on the offers currently published. H200 and B200
                requirements can be submitted for review — availability and pricing to be
                confirmed.{" "}
                <Link href="/en/gpu-as-a-service/gpu-rental-pricing/" className="text-accent hover:underline">
                  Compare GPU prices in €/GPU/h
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="border-t border-border/50">
        <div className="mx-auto max-w-[900px] px-5 pb-16 pt-13 md:px-10">
          <h2 className="mb-6 font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-accent">
            Frequently asked questions
          </h2>
          <div className="flex flex-col divide-y divide-border/70 overflow-hidden rounded-xl border border-border">
            {GAAS_FAQ_EN.map(item => (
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
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-3 px-5 py-8 text-[12px] text-muted-foreground md:flex-row md:items-center md:px-10">
          <span>© {new Date().getFullYear()} DatacenterMarket — a service by Anavim Advisory SAS, Paris, France.</span>
          <div className="flex gap-5">
            <Link href="/" className="text-accent transition-colors hover:text-accent/80">
              Version française
            </Link>
            <a href="/privacy" className="transition-colors hover:text-foreground">
              Privacy
            </a>
            <a href="/terms" className="transition-colors hover:text-foreground">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
