import { notFound } from "next/navigation";
import BlogCategoryLayout from "@/components/blog/BlogCategoryLayout";
import { blogSections } from "@/lib/blog-sections";
import { getMessages } from "@/lib/i18n/messages";
import type { Locale } from "@/lib/i18n/config";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const messages = await getMessages(locale);
  const page = messages.blogCategoryPages?.["empresa"];
  const section = blogSections.find((item) => item.slug === "empresa");

  return buildMetadata({
    locale,
    title: page?.seoTitle,
    description: page?.description,
    pathByLocale: {
      en: "/en/blog/empresa",
      es: "/es/blog/empresa",
    },
    ogImage: section?.image,
  });
}

export default async function BlogEmpresaPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const section = blogSections.find((item) => item.slug === "empresa");
  const messages = await getMessages(locale);
  const page = messages.blogCategoryPages?.["empresa"];
  const localizedSection = section
    ? {
        ...section,
        title: page?.title ?? section.title,
        manifesto: page?.manifesto ?? section.manifesto,
        subtopics: section.subtopics.map((subtopic) => ({
          ...subtopic,
          label:
            messages.blogSections?.["empresa"]?.subtopics?.[subtopic.slug] ??
            subtopic.label,
        })),
      }
    : null;

  if (!section || !localizedSection) {
    notFound();
  }

  const posts = Object.entries(messages.blog.posts)
    .filter(([slug]) => !section.postSlugs || section.postSlugs.includes(slug))
    .map(([slug, post]: any) => ({
      href: `/${locale}/blog/${slug}`,
      title: post.title,
      excerpt: post.excerpt,
    }));

  return (
    <BlogCategoryLayout
      section={localizedSection}
      locale={locale}
      posts={posts}
      backLabel={messages.common.backToJournal}
      sectionEyebrow={messages.blog.categoryPage.eyebrow}
      subtopicsSrTitle={messages.blog.categoryPage.subtopicsSr}
      postsSrTitle={messages.blog.categoryPage.postsSr}
    />
  );
}
