/**
 * JSON-LD Structured Data Components for SEO
 * These components inject schema.org structured data into the page.
 */

import { SAME_AS } from "@/lib/profile";

// ─── Person + ProfessionalService ────────────────────────────────────────────

const SITE = "https://gabsii.com";
const PERSON_ID = `${SITE}/#person`;
const BUSINESS_ID = `${SITE}/#business`;

// Keep in step with the visible stack lists: the markup must not claim more than the page.
const KNOWS_ABOUT = [
  "Spryker Commerce OS",
  "Spryker B2B Commerce",
  "Spryker Glue API",
  "E-Commerce",
  "PHP",
  "Symfony",
  "Laravel",
  "MySQL",
  "PostgreSQL",
  "Elasticsearch",
  "Redis",
  "RabbitMQ",
  "Docker",
  "REST API",
  "Fullstack Development",
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Payload CMS",
  "Headless Commerce",
  "Technical SEO",
  "AI-assisted software development",
  "Agentic AI workflows",
  "Claude Code",
  "Model Context Protocol (MCP)",
  "FastMCP",
  "Python",
  "FastAPI",
  "LLM integration",
  "DevOps",
  "CI/CD",
  "GitHub Actions",
  "Traefik",
  "Ansible",
  "Prometheus",
  "Grafana",
];

const DACH = [
  { "@type": "Country", name: "Austria" },
  { "@type": "Country", name: "Germany" },
  { "@type": "Country", name: "Switzerland" },
];

export function PersonJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Lukas Gabsi",
        alternateName: "Gabsii",
        url: SITE,
        image: `${SITE}/icon512_rounded.png`,
        jobTitle: "Freelance Spryker & Fullstack Developer",
        description:
          "Certified Spryker developer and freelance full-stack engineer with 5+ years of experience in PHP, Symfony and e-commerce, plus React, Next.js and TypeScript. Remote across DACH, onsite in Vienna.",
        sameAs: SAME_AS,
        knowsAbout: KNOWS_ABOUT,
        knowsLanguage: ["de", "en"],
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name: "Spryker Certified Developer",
          credentialCategory: "certification",
          recognizedBy: { "@type": "Organization", name: "Spryker Systems GmbH", url: "https://spryker.com" },
        },
        homeLocation: { "@type": "City", name: "Vienna", address: { "@type": "PostalAddress", addressLocality: "Vienna", addressCountry: "AT" } },
        worksFor: { "@id": BUSINESS_ID },
      },
      {
        "@type": "ProfessionalService",
        "@id": BUSINESS_ID,
        name: "Gabsii Digital System GmbH",
        alternateName: "Gabsii",
        url: SITE,
        logo: `${SITE}/logo-blank-dark.svg`,
        image: `${SITE}/icon512_rounded.png`,
        email: "hello@gabsii.com",
        founder: { "@id": PERSON_ID },
        vatID: "ATU79914568",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Herrengutgasse 18",
          postalCode: "6923",
          addressLocality: "Lauterach",
          addressRegion: "Vorarlberg",
          addressCountry: "AT",
        },
        areaServed: [...DACH, { "@type": "Place", name: "Remote (EU)" }],
        knowsAbout: KNOWS_ABOUT,
        knowsLanguage: ["de", "en"],
        sameAs: SAME_AS,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ─── WebSite ──────────────────────────────────────────────────────────────────

interface WebSiteJsonLdProps {
  name?: string;
  url?: string;
  description?: string;
}

export function WebSiteJsonLd({
  name = "Gabsii",
  url = "https://gabsii.com",
  description = "Digital Innovation & Web Solutions by Gabsii – Austria-based freelancer specializing in advanced software development and full-stack solutions."
}: WebSiteJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url,
    description,
    author: {
      "@type": "Person",
      name: "Lukas Gabsi"
    },
    inLanguage: ["en", "de"]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ─── Project (CreativeWork) ───────────────────────────────────────────────────

interface ProjectJsonLdProps {
  name: string;
  description?: string;
  url: string;
  image?: string;
  datePublished?: string;
}

export function ProjectJsonLd({
  name,
  description,
  url,
  image,
  datePublished
}: ProjectJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name,
    description,
    url,
    ...(image && { image }),
    ...(datePublished && { datePublished }),
    author: {
      "@type": "Person",
      name: "Lukas Gabsi"
    },
    creator: {
      "@type": "Person",
      name: "Lukas Gabsi"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ─── BlogPosting ──────────────────────────────────────────────────────────────

interface ArticleJsonLdProps {
  headline: string;
  description?: string;
  url: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
}

export function ArticleJsonLd({
  headline,
  description,
  url,
  image,
  datePublished,
  dateModified
}: ArticleJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description,
    url,
    ...(image && { image }),
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      "@type": "Person",
      name: "Lukas Gabsi",
      url: "https://gabsii.com"
    },
    publisher: {
      "@type": "Organization",
      name: "Gabsii",
      url: "https://gabsii.com",
      logo: {
        "@type": "ImageObject",
        url: "https://gabsii.com/logo-blank-dark.svg"
      }
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url
    },
    isPartOf: {
      "@type": "Blog",
      name: "Gabsii Blog",
      url: "https://gabsii.com/posts"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ─── BreadcrumbList ───────────────────────────────────────────────────────────

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbJsonLdProps {
  items: BreadcrumbItem[];
}

/**
 * Renders a BreadcrumbList schema, eligible for SERP breadcrumb display.
 * Pass items in order: Home first, current page last.
 */
export function BreadcrumbJsonLd({ items }: BreadcrumbJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ─── Service ──────────────────────────────────────────────────────────────────

interface ServiceItem {
  name: string;
  description: string;
  serviceType: string;
}

interface ServiceJsonLdProps {
  services: ServiceItem[];
  url?: string;
}

export function ServiceJsonLd({ services, url = "https://gabsii.com/services" }: ServiceJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": services.map((service) => ({
      "@type": "Service",
      name: service.name,
      description: service.description,
      serviceType: service.serviceType,
      provider: { "@id": BUSINESS_ID },
      areaServed: [...DACH, { "@type": "Place", name: "Remote (EU)" }],
      url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ─── FAQPage ──────────────────────────────────────────────────────────────────

interface FaqJsonLdProps {
  items: { question: string; answer: string }[];
}

/** Only for questions whose answers are visible on the same page. */
export function FaqJsonLd({ items }: FaqJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ─── Combined layout schema ───────────────────────────────────────────────────

/**
 * Combined JSON-LD for the root layout.
 * Renders Person + WebSite on every page.
 */
export function JsonLd() {
  return (
    <>
      <PersonJsonLd />
      <WebSiteJsonLd />
    </>
  );
}
