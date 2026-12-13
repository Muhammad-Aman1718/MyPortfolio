/** schema.org JSON-LD builders, rendered through <JsonLd>. */
import { EXPERIENCE, PERSON_ID, SERVICES, SITE } from "@/constants/constant";
import { absoluteUrl } from "@/utils/content";
import { isoDateTime } from "@/utils/format";
import type { Faq, PaperSummary, PostSummary, Project } from "@/types/types";

/** Who runs this site (sitewide, in the root layout). */
export const personSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.name,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: SITE.role,
  worksFor: { "@type": "Organization", name: SITE.employer },
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.location.city,
    addressCountry: SITE.location.countryCode,
  },
  knowsAbout: SITE.knowsAbout,
  sameAs: SITE.socials.map((s) => s.href),
});

/** The site name shown in Google results — home page only, per Google's site-name guide. */
export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  alternateName: [new URL(SITE.url).host],
  description: SITE.description,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
});

export const experienceProfile = () => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.name,
    hasOccupation: EXPERIENCE.map((e) => ({
      "@type": "Occupation",
      name: e.role,
      occupationLocation: { "@type": "City", name: e.location },
      skills: e.tags.join(", "),
    })),
  },
});

export const serviceList = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.name,
      description: s.description,
      provider: { "@type": "Person", "@id": PERSON_ID, name: SITE.name },
      areaServed: "Worldwide",
    },
  })),
});

export const blogPosting = (post: PostSummary) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.seoTitle ?? post.title,
  description: post.seoDescription ?? post.excerpt,
  datePublished: isoDateTime(post.publishedAt),
  dateModified: isoDateTime(post.updatedAt ?? post.publishedAt),
  url: absoluteUrl(`/posts/${post.slug}`),
  mainEntityOfPage: absoluteUrl(`/posts/${post.slug}`),
  author:
    post.author === SITE.name
      ? { "@type": "Person", "@id": PERSON_ID, name: SITE.name, url: SITE.url }
      : { "@type": "Person", name: post.author },
  publisher: { "@id": PERSON_ID },
  articleSection: post.category,
  keywords: post.tags.join(", "),
  timeRequired: `PT${post.readingMinutes}M`,
  ...(post.coverImage && { image: absoluteUrl(post.coverImage) }),
  ...(post.series && { isPartOf: { "@type": "CreativeWorkSeries", name: post.series } }),
});

export const scholarlyArticle = (paper: PaperSummary) => ({
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  headline: paper.seoTitle ?? paper.title,
  abstract: paper.abstract,
  datePublished: isoDateTime(paper.publishedAt),
  url: absoluteUrl(`/posts/research/${paper.slug}`),
  author: paper.authors.map((name) => ({ "@type": "Person", name })),
  keywords: paper.tags.join(", "),
  ...(paper.doi && { identifier: { "@type": "PropertyValue", propertyID: "DOI", value: paper.doi } }),
  ...((paper.paperUrl || paper.pdfUrl) && { sameAs: paper.paperUrl ?? paper.pdfUrl }),
  ...(paper.coverImage && { image: absoluteUrl(paper.coverImage) }),
});

/** Breadcrumb trail after Home, e.g. Projects › DermaCare (shown in search results). */
export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map((crumb, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: crumb.name,
    item: absoluteUrl(crumb.path),
  })),
});

/** FAQ answers exactly as shown on the page. */
export const faqPage = (items: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
});

/** A project case study, about the app it covers. */
export const caseStudy = (project: Project) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: `${project.name} — case study`,
  description: project.summary,
  url: absoluteUrl(`/projects/${project.slug}`),
  author: { "@type": "Person", "@id": PERSON_ID, name: SITE.name },
  keywords: project.tags.join(", "),
  ...(project.images?.[0] && { image: absoluteUrl(project.images[0].src) }),
  about: { "@type": "MobileApplication", name: project.name, operatingSystem: project.platform },
});
