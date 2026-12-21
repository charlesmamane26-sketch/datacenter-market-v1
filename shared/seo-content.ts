/**
 * Contenu SEO structuré partagé entre les pages éditoriales (client) et les
 * balisages JSON-LD (SeoManager + prérendu) : FAQ de la page pilier, builders
 * Service et FAQPage. Même contrainte que shared/seo.ts : agnostique de
 * l'environnement.
 *
 * Véracité : aucun prix, délai, SLA ni lieu d'hébergement chiffré ici. Le catalogue
 * de server/seed.ts est fictif (démonstration) : ces données n'existent que sur les
 * offres publiées. Aucune gamme n'est annoncée comme présente ou absente du
 * catalogue : la disponibilité dépend des offres publiées, sinon elle est à étudier,
 * sans prétendre qu'une consultation fournisseur a déjà eu lieu.
 */
// Helper local (dupliqué de shared/seo.ts) pour garder ce module sans import :
// seo.ts importe seo-content.ts, l'inverse créerait un cycle.
const absoluteUrl = (base: string, path: string) => base.replace(/\/+$/, "") + path;

export type FaqItem = { question: string; answer: string };

/** FAQ de la page pilier /gpu-as-a-service/ — balisée FAQPage. */
export const GAAS_FAQ: FaqItem[] = [
  {
    question: "Pourquoi comparer les offres GPU as a Service via une place de marché ?",
    answer:
      "Parce que les offres sont difficiles à comparer. DatacenterMarket présente les offres publiées dans un format commun — prix mensuel, délai indicatif, SLA et localisation — afin d'en faciliter la comparaison.",
  },
  {
    question: "Qu'est-ce que le GPU as a Service ?",
    answer:
      "C'est la location de puissance de calcul GPU hébergée en datacenter, en souscription mensuelle, plutôt que l'achat de serveurs. DatacenterMarket permet de comparer jusqu'à trois offres publiées, selon leur prix, leur délai indicatif, leur SLA et leur localisation.",
  },
  {
    question: "Combien coûte la location d'un GPU H100 ?",
    answer:
      "Le prix dépend de la taille du cluster, de la durée d'engagement, du SLA et de la localisation. Chaque offre publiée affiche sa mensualité et ses éventuels frais d'installation. Pour comparer, divisez la mensualité par le nombre de GPU, puis par 730 heures : vous obtenez un équivalent en €/GPU/h, hors frais d'installation.",
  },
  {
    question: "Quels sont les délais pour obtenir des GPU ?",
    answer:
      "Ils dépendent du fournisseur et de la configuration. Chaque offre publiée affiche un délai indicatif de mise en service ; l'estimation à retenir est celle de l'option choisie.",
  },
  {
    question: "Peut-on héberger ses GPU en France ?",
    answer:
      "Oui, si une offre publiée est hébergée en France : chaque offre précise sa localisation, toujours dans l'UE. À défaut, contactez-nous : la disponibilité et les conditions d'un hébergement 100 % France restent à confirmer.",
  },
  {
    question: "Vaut-il mieux louer ou acheter ses GPU ?",
    answer:
      "L'achat (CAPEX) se justifie pour une charge stable qui saturera le matériel plusieurs années, avec une équipe pour l'exploiter. La location (OPEX) l'emporte quand le besoin est ponctuel, évolutif ou urgent : démarrage rapide, budget mensuel, risque d'obsolescence porté par le fournisseur.",
  },
  {
    question: "Quelle gamme GPU choisir pour l'inférence LLM ?",
    answer:
      "Le NVIDIA L40S 48 Go est conçu pour l'inférence en production. Pour de très grands modèles, le H200 offre 141 Go de mémoire ; sa disponibilité dépend des offres publiées. Pour le prototypage à budget contraint, la RTX 4090 24 Go permet d'itérer avant le passage à l'échelle.",
  },
  {
    question: "DatacenterMarket est-il un fournisseur de cloud ?",
    answer:
      "Non. DatacenterMarket est édité par Anavim Advisory SAS et ne possède ni n'exploite l'infrastructure. Le service compare les options distinctes disponibles dans son catalogue ; leur nombre dépend des offres publiées et des critères saisis.",
  },
  {
    question: "Peut-on louer des H200 ou des B200 ?",
    answer:
      "Oui, si une offre publiée en comporte. Sinon, transmettez-nous le besoin pour étude : disponibilité et tarifs restent à confirmer.",
  },
];

/** FAQ anglaise pour la landing /en — balisée FAQPage. */
export const GAAS_FAQ_EN: FaqItem[] = [
  {
    question: "Why compare GPU-as-a-Service offers through a marketplace?",
    answer:
      "GPU offers are difficult to compare. DatacenterMarket presents published offers in one format — monthly price, indicative lead time, SLA and location — so they can be compared consistently.",
  },
  {
    question: "What is GPU as a Service?",
    answer:
      "It is renting datacenter-hosted GPU compute on a monthly subscription instead of buying servers. DatacenterMarket lets you compare up to three published offers by price, indicative lead time, SLA and location.",
  },
  {
    question: "How much does it cost to rent an H100 GPU?",
    answer:
      "The price depends on cluster size, commitment length, SLA and location. Each published offer shows its monthly price and any setup fees. To compare offers, divide the monthly price by the number of GPUs, then by 730 hours: the result is an equivalent in €/GPU/h, excluding setup fees.",
  },
  {
    question: "How fast can I get GPUs?",
    answer:
      "It depends on the provider and the configuration. Each published offer shows an indicative provisioning lead time. The applicable estimate is the one shown on the option you choose.",
  },
  {
    question: "Can I host GPUs in the EU under GDPR?",
    answer:
      "Every offer in our catalogue is hosted in the EU and states its location, which makes demonstrating GDPR compliance simpler. Hosting exclusively in France is possible if a published offer is located there. Otherwise, submit the requirement for review: availability and terms remain to be confirmed.",
  },
  {
    question: "Is it better to rent or buy GPUs?",
    answer:
      "Buying (CAPEX) makes sense for a stable workload that will saturate the hardware for several years, with a team to operate it. Renting (OPEX) wins when the need is occasional, evolving or urgent: fast start, monthly budget, obsolescence risk carried by the provider.",
  },
  {
    question: "Which GPU range should I choose for LLM inference?",
    answer:
      "The NVIDIA L40S 48 GB is designed for production inference. For very large models, the H200 offers 141 GB of memory; its availability depends on the offers published. For prototyping on a constrained budget, the RTX 4090 24 GB lets you iterate before scaling up.",
  },
  {
    question: "Is DatacenterMarket a cloud provider?",
    answer:
      "No. DatacenterMarket is operated by Anavim Advisory SAS and neither owns nor runs infrastructure. It compares the distinct options available in its catalogue; the number returned depends on the offers published and the criteria supplied.",
  },
  {
    question: "Can I rent H200 or B200 GPUs?",
    answer:
      "Yes, if a published offer includes them. Otherwise, submit the requirement for review: availability and pricing remain to be confirmed.",
  },
];

/** JSON-LD Service pour la page pilier. */
export function serviceJsonLd(base: string): object {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(base, "/gpu-as-a-service/#service"),
    name: "Comparateur d'offres GPU as a Service",
    serviceType: "Centralisation et comparaison d'offres de capacité GPU (place de marché)",
    description:
      "DatacenterMarket permet de comparer jusqu'à trois offres GPU as a Service publiées, selon leur prix, leur délai indicatif, leur SLA et leur localisation.",
    provider: { "@id": absoluteUrl(base, "/#organization") },
    areaServed: "Europe",
    url: absoluteUrl(base, "/gpu-as-a-service/"),
  };
}

/** JSON-LD Service (version anglaise) pour la landing /en. */
export function serviceJsonLdEn(base: string): object {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(base, "/en/#service"),
    name: "GPU-as-a-Service offer comparison",
    serviceType: "Centralisation and comparison of GPU capacity offers (marketplace)",
    description:
      "DatacenterMarket lets you compare up to three published GPU-as-a-Service offers by price, indicative lead time, SLA and location.",
    provider: { "@id": absoluteUrl(base, "/#organization") },
    areaServed: "Europe",
    url: absoluteUrl(base, "/en/"),
    inLanguage: "en",
  };
}

/** JSON-LD FAQPage à partir d'une liste de questions/réponses. */
export function faqJsonLd(items: FaqItem[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(item => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
