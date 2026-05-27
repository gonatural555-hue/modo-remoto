// Client not required: no scroll animation needed for visibility.
import PostCard from "@/components/blog/PostCard";

type BlogPostItem = {
  href: string;
  title: string;
  excerpt: string;
  image: string;
};

type BlogGridProps = {
  posts: BlogPostItem[];
  ctaLabel: string;
};

export default function BlogGrid({ posts, ctaLabel }: BlogGridProps) {
  return (
    <section className="pb-16 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard
              key={post.href}
              href={post.href}
              title={post.title}
              excerpt={post.excerpt}
              image={post.image}
              ctaLabel={ctaLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

