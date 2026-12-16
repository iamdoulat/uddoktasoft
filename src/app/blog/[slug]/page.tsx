import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { CTASection } from "@/components/home/CTASection";
import { blogArticles, getBlogBySlug } from "@/data/blog";
import { buildBreadcrumbJsonLd, createPageMetadata, serializeJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) {
    return createPageMetadata({
      title: "Article Not Found | Uddokta Soft",
      description: "The requested article could not be found.",
      path: `/blog/${slug}`,
    });
  }

  return createPageMetadata({
    title: `${article.title} | Uddokta Soft Blog`,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    ogImage: article.coverImage,
  });
}

async function BlogDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);

  if (!article) {
    notFound();
  }

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
    { name: article.title, url: `/blog/${article.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <article className="bg-white/80 py-12 sm:py-16 lg:py-20 dark:bg-[#041410]/70">
        <Container className="max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#1B4C40] hover:underline dark:text-[#B3E719]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Articles
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#647671] dark:text-[#88A49B]">
            <span className="rounded-full bg-[#EEF8D0] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1B4C40] dark:bg-[#B3E719]/20 dark:text-[#B3E719]">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(article.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#091627] dark:text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {article.title}
          </h1>

          <div className="mt-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#091627] text-[#B3E719] dark:bg-[#B3E719] dark:text-[#041410]">
              <User className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#091627] dark:text-white">{article.author}</p>
              <p className="text-xs text-[#647671] dark:text-[#88A49B]">{article.authorRole}</p>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-[#E2E8E5] dark:border-white/10">
            <Image
              src={article.coverImage}
              alt={article.title}
              width={1000}
              height={600}
              priority
              unoptimized={article.coverImage.endsWith(".svg")}
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-6 text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] sm:text-lg">
            <p className="font-semibold text-[#091627] dark:text-white">{article.excerpt}</p>
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </article>

      <CTASection />
    </>
  );
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}
