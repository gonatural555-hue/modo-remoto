import { notFound } from "next/navigation";
import BlogPostExperience from "@/components/blog/BlogPostExperience";
import { blogSections } from "@/lib/blog-sections";
import { getMessages } from "@/lib/i18n/messages";
import { locales, type Locale } from "@/lib/i18n/config";
import { buildMetadata, formatTemplate } from "@/lib/seo";

export async function generateStaticParams() {
  const messages = await getMessages("en");
  const slugs = Object.keys(messages.blog.posts);
  return locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const messages = await getMessages(locale);
  const post = messages.blog.posts[slug];

  if (!post) {
    return {
      title: "Post no encontrado | Go Natural",
    };
  }

  const seo = messages.seo?.blogPost;
  const title = formatTemplate(seo?.titleTemplate || "{title} | Journal", {
    title: post.title,
  });
  const description = formatTemplate(seo?.descriptionTemplate || "{excerpt}", {
    excerpt: post.excerpt || post.subtitle || post.title,
  });
  const heroImage =
    post.heroImage ||
    post.sections?.[0]?.image ||
    "/assets/images/blog/blog-hero.webp";
  const pathByLocale = locales.reduce(
    (acc, localeKey) => ({
      ...acc,
      [localeKey]: `/${localeKey}/blog/${slug}`,
    }),
    {} as Record<Locale, string>
  );

  return buildMetadata({
    locale,
    title,
    description,
    pathByLocale,
    ogImage: heroImage,
    ogType: "article",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const messages = await getMessages(locale);
  const post = messages.blog.posts[slug];

  if (!post) {
    notFound();
  }

  const heroImage =
    post.heroImage ||
    post.sections?.[0]?.image ||
    "/assets/images/blog/blog-hero.webp";

  const intro = typeof post.intro === "string" ? post.intro : "";
  const sections = Array.isArray(post.sections) ? post.sections : [];
  const closing = typeof post.closing === "string" ? post.closing : "";

  const sectionForPost = blogSections.find((section) => section.postSlugs?.includes(slug));
  const categoryLabel =
    (sectionForPost && messages.blogSections?.[sectionForPost.slug]?.title) ||
    sectionForPost?.title ||
    messages.blogPostPage?.defaultCategory ||
    "Insights";
  const readingWordCount = [intro, closing, ...sections.flatMap((item: any) => item.paragraphs || [])]
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.round(readingWordCount / 190));
  const readingTimeLabelTemplate =
    messages.blogPostPage?.readingTimeLabel || "{minutes} min de lectura";
  const readTime = readingTimeLabelTemplate.replace("{minutes}", String(readingMinutes));

  const allPosts = Object.entries(messages.blog.posts).map(([postSlug, value]: any) => ({
    slug: postSlug,
    title: value.title || "",
    excerpt: value.excerpt || value.subtitle || "",
    image:
      value.heroImage ||
      value.sections?.[0]?.image ||
      "/assets/images/blog/inzaid-hero-1280.png",
  }));

  const sameCategorySlugs = sectionForPost?.postSlugs || [];
  const relatedFromSameCategory = sameCategorySlugs
    .filter((postSlug) => postSlug !== slug)
    .map((postSlug) => allPosts.find((item) => item.slug === postSlug))
    .filter(Boolean) as {
    slug: string;
    title: string;
    excerpt: string;
    image: string;
  }[];

  const fallbackRelated = allPosts.filter(
    (item) =>
      item.slug !== slug &&
      !relatedFromSameCategory.some((related) => related.slug === item.slug)
  );
  const relatedPosts = [...relatedFromSameCategory, ...fallbackRelated]
    .slice(0, 3)
    .map((item) => ({
      href: `/${locale}/blog/${item.slug}`,
      title: item.title,
      excerpt: item.excerpt,
      image: item.image,
    }));

  return (
    <main className="bg-[#121214]">
      <BlogPostExperience
        locale={locale}
        title={post.title}
        subtitle={post.subtitle}
        image={heroImage}
        category={categoryLabel}
        readTime={readTime}
        intro={intro}
        sections={sections}
        closing={closing}
        relatedPosts={relatedPosts}
        backHref={`/${locale}/blog`}
        labels={{
          tocTitle: messages.blogPostPage?.tocTitle || "Contenido",
          relatedTitle: messages.blogPostPage?.relatedTitle || "Articulos relacionados",
          backToJournal: messages.common.backToJournal,
          readArticle: messages.common.readArticle,
          ctaEyebrow: messages.blogPostPage?.ctaEyebrow || "Proyecto web",
          ctaTitle:
            messages.blogPostPage?.ctaTitle || "Convirtamos este insight en crecimiento real.",
          ctaText:
            messages.blogPostPage?.ctaText ||
            "Disenamos experiencias web premium para marcas que buscan resultados.",
          ctaButton: messages.blogPostPage?.ctaButton || "Abrir consulta",
          modalTitle: messages.blogPostPage?.modal?.title || "Hablemos de tu proyecto",
          modalSubtitle:
            messages.blogPostPage?.modal?.subtitle ||
            "Contanos que necesitas y te respondemos con una propuesta clara.",
          modalName: messages.blogPostPage?.modal?.name || "Nombre y empresa",
          modalEmail: messages.blogPostPage?.modal?.email || "Email",
          modalMessage:
            messages.blogPostPage?.modal?.message || "Contanos sobre tu proyecto",
          modalSubmit: messages.blogPostPage?.modal?.submit || "Enviar",
          modalSending: messages.blogPostPage?.modal?.sending || "Enviando...",
          modalSuccess:
            messages.blogPostPage?.modal?.success || "Mensaje enviado correctamente.",
          modalError:
            messages.blogPostPage?.modal?.error ||
            "No pudimos enviar tu mensaje. Intenta de nuevo.",
          close: messages.blogPostPage?.modal?.close || "Cerrar",
          imageAlt: messages.blogPostPage?.imageAlt || "Article image",
        }}
      />
    </main>
  );
}

