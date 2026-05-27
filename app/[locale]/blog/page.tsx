import BlogHero from "@/components/blog/BlogHero";
import BlogGrid from "@/components/blog/BlogGrid";
import { getMessages } from "@/lib/i18n/messages";
import { createTranslator } from "@/lib/i18n/translate";
import type { Locale } from "@/lib/i18n/config";
import { buildMetadata } from "@/lib/seo";

const BLOG_HERO_IMAGE = "/assets/images/blog/inzaid-hero-1280.png";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const messages = await getMessages(locale);
  const seo = messages.seo?.blog;

  return buildMetadata({
    locale,
    title: seo?.title,
    description: seo?.description,
    pathByLocale: {
      en: "/en/blog",
      es: "/es/blog",
    },
    ogImage: BLOG_HERO_IMAGE,
  });
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const messages = await getMessages(locale);
  const t = createTranslator(messages);
  const posts = Object.entries(messages.blog.posts).map(([slug, post]: any) => ({
    href: `/${locale}/blog/${slug}`,
    title: post.title,
    excerpt: post.excerpt,
    image: post.heroImage || post.sections?.[0]?.image || BLOG_HERO_IMAGE,
  }));

  return (
    <main className="bg-[#FFFFFF]">
      <BlogHero
        title={t("blog.title")}
        subtitle={t("blog.subtitle")}
        image={BLOG_HERO_IMAGE}
        eyebrow={t("blog.heroEyebrow")}
      />

      <BlogGrid posts={posts} ctaLabel={t("common.readArticle")} />
    </main>
  );
}

