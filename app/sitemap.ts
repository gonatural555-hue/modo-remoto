import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { blogSections } from "@/lib/blog-sections";
import { LEGAL_SLUGS, getSiteUrl } from "@/lib/seo";

const BASE_PAGES = ["", "about", "contact", "blog"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const now = new Date();
  const urls: MetadataRoute.Sitemap = [];

  locales.forEach((locale) => {
    BASE_PAGES.forEach((path) => {
      const url = `${baseUrl}/${locale}${path ? `/${path}` : ""}`;
      urls.push({ url, lastModified: now });
    });
  });

  const messages = await getMessages("en");
  const postSlugs = Object.keys(messages.blog.posts);
  locales.forEach((locale) => {
    postSlugs.forEach((slug) => {
      urls.push({
        url: `${baseUrl}/${locale}/blog/${slug}`,
        lastModified: now,
      });
    });
  });

  locales.forEach((locale) => {
    blogSections.forEach((section) => {
      urls.push({
        url: `${baseUrl}/${locale}/blog/${section.slug}`,
        lastModified: now,
      });
    });
  });

  locales.forEach((locale) => {
    urls.push({
      url: `${baseUrl}/${locale}/${LEGAL_SLUGS.privacy[locale]}`,
      lastModified: now,
    });
    urls.push({
      url: `${baseUrl}/${locale}/${LEGAL_SLUGS.cookies[locale]}`,
      lastModified: now,
    });
    urls.push({
      url: `${baseUrl}/${locale}/${LEGAL_SLUGS.terms[locale]}`,
      lastModified: now,
    });
    urls.push({
      url: `${baseUrl}/${locale}/${LEGAL_SLUGS.disclaimer[locale]}`,
      lastModified: now,
    });
  });

  return urls;
}

