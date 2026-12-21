import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteFooter from "@/components/marketing/SiteFooter";
import SiteHeader from "@/components/marketing/SiteHeader";

/**
 * Page satellite SEO « Prix de location GPU » (/gpu-as-a-service/prix-location-gpu/).
 * Véracité : méthode de comparaison, sans aucun tarif. server/seed.ts est un
 * catalogue de démonstration, fictif : ne jamais en tirer un prix, un délai, un SLA
 * ou un lieu. Une grille ne peut revenir ici qu'à partir d'offres réelles.
 * H200/B200 : disponibilité et tarifs toujours « à confirmer ».
 */
export default function GpuPrixLocation() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="container py-12 max-w-4xl">
        <nav aria-label="Fil d'Ariane" className="text-sm text-muted-foreground mb-8">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-foreground transition-colors">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <Link href="/gpu-as-a-service/" className="hover:text-foreground transition-colors">
                GPU as a Service
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" className="text-foreground">
              Prix de location GPU
            </li>
          </ol>
        </nav>

        <article className="space-y-12">
          <header className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Comparer les prix GPU : convertir chaque offre en €/GPU/h
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Combien coûte la location d'un GPU pour vos projets d'IA ? Le coût d'un GPU cloud
              dédié varie fortement selon la génération de carte, la taille du cluster et la durée
              d'engagement. Cette page explique comment ramener des offres hétérogènes à une même
              unité, l'euro par GPU et par heure, et quels postes vérifier avant de trancher.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              DatacenterMarket est une place de marché de capacité GPU : nous ne possédons ni
              n'exploitons les infrastructures, nous mettons en concurrence des fournisseurs
              européens (opérateurs de datacenters, clouds GPU) pour votre besoin. Le prix dépend
              donc du fournisseur et de la configuration : il est affiché sur chaque offre publiée.
            </p>
          </header>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold">Convertir une mensualité en €/GPU/h</h2>
            <p className="text-muted-foreground leading-relaxed">
              Notre catalogue porte sur des configurations dédiées, facturées au mois, avec
              d'éventuels frais d'installation. Les clouds GPU à la demande affichent, eux, un prix
              à l'heure. Pour comparer les deux, divisez la mensualité par le nombre de GPU, puis
              par 730, le nombre moyen d'heures dans un mois.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Autrement dit, 730 € par GPU et par mois équivalent à 1 €/GPU/h. C'est une règle de
              calcul, non un tarif.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Deux réserves. Cette conversion suppose un usage continu : si vos GPU ne tournent que
              la moitié du temps, l'heure réellement utilisée coûte deux fois plus cher. Par
              ailleurs, le résultat ne comprend pas les frais d'installation, à répartir sur la
              durée de location prévue.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold">
              Les facteurs qui font varier le prix de location d'un GPU
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Deux offres « H100 » peuvent afficher des écarts de prix significatifs. Avant de
              comparer un coût GPU cloud à un autre, vérifiez sur quoi porte réellement le tarif :
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>
                Génération du GPU : une H100 se loue nettement plus cher qu'une A100 ou qu'une RTX
                4090, à dimensionnement égal.
              </li>
              <li>
                Nombre de GPU et interconnexion : un cluster de 16 GPU interconnectés pour
                l'entraînement distribué ne se tarife pas comme des cartes isolées.
              </li>
              <li>
                Durée d'engagement : un engagement plus long se négocie généralement mieux qu'un
                besoin ponctuel.
              </li>
              <li>
                Niveau de SLA : passer de 99,0 % à 99,99 % de disponibilité suppose plus de
                redondance, donc un tarif plus élevé.
              </li>
              <li>
                Localisation du datacenter : les prix varient d'une place européenne à l'autre, en
                raison notamment du coût de l'électricité.
              </li>
              <li>
                Stockage et réseau : volumétrie de stockage, débit d'interconnexion et bande
                passante sortante peuvent peser sur la facture finale.
              </li>
              <li>
                Frais d'installation : certaines configurations dédiées comportent des frais de
                mise en service, à intégrer dans le coût complet.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold">
              Comment obtenir une offre chiffrée : l'appel au marché
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Décrivez votre besoin dans notre formulaire en ligne : type de charge de travail
              (entraînement, fine-tuning, inférence), nombre de GPU, budget et contraintes
              éventuelles.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Notre moteur de comparaison confronte votre besoin au catalogue et vous propose
              jusqu'à trois offres : l'offre au meilleur rapport qualité/prix, la plus rapide à
              déployer et la moins chère. Vous commandez et payez en ligne (paiement Stripe), le
              fournisseur provisionne l'infrastructure, et vous suivez le déploiement depuis votre
              tableau de bord client.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Notre promesse : une capacité mobilisée en 72 h par appel au marché, pour les
              configurations qui le permettent. Dans tous les cas, reportez-vous au délai indicatif
              affiché sur l'offre.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-base"
            >
              <Link href="/workload">
                Décrire mon besoin et recevoir jusqu'à trois offres
                <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
              </Link>
            </Button>
          </section>

          <section className="space-y-4 border-t border-border/50 pt-10">
            <h2 className="text-3xl font-bold">Pour aller plus loin</h2>
            <p className="text-muted-foreground leading-relaxed">
              Cette page complète notre guide{" "}
              <Link href="/gpu-as-a-service/" className="text-accent hover:underline">
                GPU as a Service : louer de la puissance de calcul IA en Europe
              </Link>
              , qui détaille gammes, cas d'usage et critères de choix d'un fournisseur.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Vos données doivent rester en Europe, voire en France ? Les offres de notre catalogue
              sont hébergées dans l'UE (résidence des données UE, conformité RGPD). Consultez notre
              page dédiée au{" "}
              <Link
                href="/gpu-as-a-service/gpu-souverain-france/"
                className="text-accent hover:underline"
              >
                GPU souverain et à l'hébergement IA en France
              </Link>
              .
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold">Questions fréquentes sur les prix de location GPU</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Quel est le prix d'un GPU H100 à l'heure ?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Il n'existe pas de tarif unique : le prix dépend de la configuration, de
                  l'engagement, du SLA et de la localisation. Chaque offre publiée affiche sa
                  mensualité ; divisez-la par le nombre de GPU, puis par 730 heures, pour obtenir
                  l'équivalent en €/GPU/h, hors frais d'installation.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">La facturation est-elle vraiment à l'heure ?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Non. Les configurations du catalogue sont dédiées et facturées au mois, avec
                  d'éventuels frais d'installation. L'équivalent €/GPU/h est un indicateur de
                  comparaison (base 730 heures par mois).
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Les prix du catalogue peuvent-ils changer ?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Oui. DatacenterMarket est un intermédiaire : le catalogue est indicatif et
                  évolutif, et le prix dépend de l'offre retenue chez le fournisseur (configuration,
                  engagement, SLA, localisation). La mise en concurrence via l'appel au marché
                  aboutit à des offres chiffrées : le prix de l'offre que vous retenez est celui
                  appliqué lors du paiement en ligne.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Peut-on louer des H200 ou des B200 ?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Oui, si une offre publiée en comporte. Sinon, nous pouvons les rechercher auprès
                  de nos fournisseurs partenaires via l'appel au marché — disponibilité et tarifs à
                  confirmer.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">
                  Sous quel délai la capacité est-elle disponible ?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Cela dépend du fournisseur et de la configuration : un délai indicatif est
                  affiché sur chaque offre publiée.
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
