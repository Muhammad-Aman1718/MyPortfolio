import type { Metadata, Viewport } from "next";
import {
  CONTENT_MESSAGES,
  DESCRIPTION_LENGTH,
  OG_IMAGE,
  SITE,
  SITE_TITLE,
  THEME,
  TITLE_MAX_LENGTH,
  TITLE_MIN_LENGTH,
  TITLE_SUFFIX,
} from "@/constants/constant";
import type { ArticleMetaInput, PageMetaInput } from "@/types/types";
import { fillTemplate, isoDateTime } from "@/utils/format";

/** Fails the build when a page's full title or meta description is outside the lengths search engines accept. */
function checkLengths(path: string, title: string, description: string) {
  const checks = [
    { field: "title", length: (title + TITLE_SUFFIX).length, min: TITLE_MIN_LENGTH, max: TITLE_MAX_LENGTH },
    { field: "meta description", length: description.length, ...DESCRIPTION_LENGTH },
  ];
  for (const { field, length, min, max } of checks) {
    if (length < min || length > max) {
      throw new Error(
        fillTemplate(CONTENT_MESSAGES.seoLength, { path, field, length: `${length}`, min: `${min}`, max: `${max}` }),
      );
    }
  }
}

/** Site-wide metadata for the root layout (title template, OG, robots). */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE_TITLE, template: `%s${TITLE_SUFFIX}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: SITE.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE.name,
    title: SITE_TITLE,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
};

export const rootViewport: Viewport = {
  themeColor: THEME.background,
  colorScheme: "dark",
};

/**
 * Per-page metadata: title (the root layout's template appends the name),
 * description, canonical URL and matching Open Graph / Twitter fields.
 */
export function pageMeta({ title, description, path }: PageMetaInput): Metadata {
  checkLengths(path, title, description);
  const full = `${title} | ${SITE.name}`;
  // A page-level openGraph object replaces the layout's, so the shared card is re-attached here
  const image = { url: OG_IMAGE.path, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: SITE_TITLE };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: SITE.name, title: full, description, images: [image] },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}

/** Metadata for an article-style page (posts, papers, case studies). */
export function articleMeta({
  title,
  description,
  path,
  publishedTime,
  modifiedTime,
  authors = [SITE.name],
  tags,
  image,
  canonical,
  noIndex = false,
}: ArticleMetaInput): Metadata {
  checkLengths(path, title, description);
  const full = `${title} | ${SITE.name}`;
  // A page-level openGraph object replaces the layout's, so the shared card is re-attached when there's no cover
  const images = [
    image
      ? { url: image, alt: title }
      : { url: OG_IMAGE.path, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: SITE_TITLE },
  ];
  return {
    title,
    description,
    alternates: { canonical: canonical ?? path },
    openGraph: {
      type: "article",
      url: path,
      siteName: SITE.name,
      title: full,
      description,
      publishedTime: publishedTime && isoDateTime(publishedTime),
      modifiedTime: modifiedTime && isoDateTime(modifiedTime),
      authors,
      tags,
      images,
    },
    twitter: { card: "summary_large_image", title: full, description, images: images.map((img) => img.url) },
    ...(noIndex && { robots: { index: false, follow: false } }),
  };
}
