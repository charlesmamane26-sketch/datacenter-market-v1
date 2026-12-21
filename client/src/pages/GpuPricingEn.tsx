import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteFooter from "@/components/marketing/SiteFooterEn";
import SiteHeader from "@/components/marketing/SiteHeaderEn";

/**
 * SEO satellite page "GPU rental pricing" (/en/gpu-as-a-service/gpu-rental-pricing).
 * Accuracy: comparison method only, no price. server/seed.ts is fictitious demo data:
 * never derive a price, lead time, SLA or location from it. A rate card may only come
 * back here from real offers. H200/B200 availability is always "to be confirmed".
 */
export default function GpuPricingEn() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="container py-12 max-w-4xl">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-8">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/en" className="hover:text-foreground transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <Link href="/en/gpu-as-a-service" className="hover:text-foreground transition-colors">
                GPU as a Service
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" className="text-foreground">
              GPU rental pricing
            </li>
          </ol>
        </nav>

        <div className="mb-8 text-sm">
          <Link
            href="/gpu-as-a-service/prix-location-gpu/"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            FR
          </Link>
        </div>

        <article className="space-y-12">
          <header className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              How to compare GPU prices: convert every offer to €/GPU/h
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              How much does it cost to rent a GPU for your AI projects? The cost of a dedicated
              cloud GPU varies widely depending on the card generation, the cluster size and the
              commitment length. This page explains how to convert dissimilar offers to a single
              unit, euros per GPU per hour, and what to check before you decide.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              DatacenterMarket is a GPU-capacity marketplace: we neither own nor operate the
              infrastructure, we put European providers (datacenter operators, GPU clouds) in
              competition for your requirement. The price therefore depends on the provider and the
              configuration: it is shown on each published offer.
            </p>
          </header>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold">Converting a monthly price to €/GPU/h</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our catalogue covers dedicated configurations, billed monthly, with possible setup
              fees. On-demand GPU clouds quote an hourly price. To compare the two, divide the
              monthly price by the number of GPUs, then by 730, the average number of hours in a
              month.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              In other words, €730 per GPU per month is equivalent to €1/GPU/h. This is a
              calculation rule, not a price.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Two caveats. The conversion assumes continuous use: if your GPUs run only half the
              time, each hour actually used costs twice as much. It also excludes setup fees, which
              should be spread over the period you plan to rent.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold">
              The factors that make GPU rental pricing vary
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Two "H100" offers can show significant price gaps. Before comparing one cloud GPU cost
              with another, check what the rate actually covers:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>
                GPU generation: an H100 rents for markedly more than an A100 or an RTX 4090, at
                equal sizing.
              </li>
              <li>
                Number of GPUs and interconnect: a cluster of 16 interconnected GPUs for distributed
                training is not priced like isolated cards.
              </li>
              <li>
                Commitment length: a longer commitment usually negotiates better than a one-off
                requirement.
              </li>
              <li>
                SLA level: moving from 99.0% to 99.99% availability implies more redundancy, hence a
                higher rate.
              </li>
              <li>
                Datacenter location: prices vary across European hubs, notably with the cost of
                electricity.
              </li>
              <li>
                Storage and network: storage volume, interconnect throughput and outbound bandwidth
                can weigh on the final bill.
              </li>
              <li>
                Setup fees: some dedicated configurations include commissioning fees, to factor into
                the full cost.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold">
              How to get a priced offer: the market call
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Describe your need in our online form: type of workload (training, fine-tuning,
              inference), number of GPUs, budget and any constraints.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our comparison engine matches your requirement against the catalogue and proposes up
              to three offers: the best value for money, the fastest to deploy and the cheapest. You
              order and pay online (Stripe payment), the provider provisions the infrastructure, and
              you track the deployment from your client dashboard.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our promise: capacity mobilised in 72 h via the market call, for configurations that
              allow it. In every case, refer to the indicative lead time shown on the offer.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-base"
            >
              <Link href="/workload">
                Describe my requirement and receive up to three offers
                <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
              </Link>
            </Button>
          </section>

          <section className="space-y-4 border-t border-border/50 pt-10">
            <h2 className="text-3xl font-bold">Going further</h2>
            <p className="text-muted-foreground leading-relaxed">
              This page complements our guide{" "}
              <Link href="/en/gpu-as-a-service" className="text-accent hover:underline">
                GPU as a Service: renting AI compute power in Europe
              </Link>
              , which details GPU ranges, use cases and criteria for choosing a provider.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Do your data need to stay in Europe, or even in France? The offers in our catalogue are
              hosted in the EU (EU data residency, GDPR compliance). See our dedicated page on{" "}
              <Link
                href="/en/gpu-as-a-service/sovereign-gpu-europe"
                className="text-accent hover:underline"
              >
                sovereign GPU and AI hosting in Europe
              </Link>
              .
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold">Frequently asked questions about GPU rental pricing</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">What is the hourly price of an H100 GPU?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  There is no single rate: the price depends on the configuration, the commitment,
                  the SLA and the location. Each published offer shows its monthly price; divide it
                  by the number of GPUs, then by 730 hours, to get the equivalent in €/GPU/h,
                  excluding setup fees.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Is billing really by the hour?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  No. The catalogue configurations are dedicated and billed monthly, with possible
                  setup fees. The €/GPU/h equivalent is a comparison indicator (730 hours per month
                  basis).
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Can catalogue prices change?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Yes. DatacenterMarket is an intermediary: the catalogue is indicative and
                  evolving, and the price depends on the offer selected at the provider
                  (configuration, commitment, SLA, location). Putting providers in competition via
                  the market call leads to priced offers: the price of the offer you select is the
                  one applied at online payment.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Can I rent H200 or B200 GPUs?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Yes, if a published offer includes them. Otherwise, we can source them from our
                  partner providers via the market call — availability and pricing to be confirmed.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">
                  How quickly is capacity available?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  It depends on the provider and the configuration: an indicative lead time is shown
                  on each published offer.
                </p>
              </div>
            </div>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
