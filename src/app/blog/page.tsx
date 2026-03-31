import type { Metadata } from "next";
import Link from "next/link";
import businessConfig from "@/config/business";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { getAllPosts } from "@/lib/blog";
import Card, { CardBody } from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Blog",
  description: `HVAC tips, maintenance advice, and company news from ${businessConfig.name}.`,
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Blog", url: "/blog" },
            ])
          ),
        }}
      />
      <section className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Blog"
          subtitle="Tips, guides, and news to help you keep your home comfortable and energy-efficient."
        />

        {posts.length === 0 ? (
          <p className="text-center text-gray-500">No blog posts yet. Check back soon!</p>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
                <Card hover>
                  <CardBody>
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div className="flex-1">
                        <h2 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                          {post.title}
                        </h2>
                        <p className="mt-2 text-gray-600 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </time>
                      {post.author && (
                        <>
                          <span aria-hidden="true">&middot;</span>
                          <span>{post.author}</span>
                        </>
                      )}
                    </div>
                    <span className="mt-3 inline-flex items-center text-primary font-semibold text-sm">
                      Read More
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
    </>
  );
}
