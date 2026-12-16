import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { CTASection } from "@/components/home/CTASection";
import { blogArticles } from "@/data/blog";
import { createPageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: "Blog & Engineering Insights | Uddokta Soft",
  description:
    "Read technical articles and product design insights from Uddokta Soft on multi-tenant SaaS, enterprise UI systems, and delivery infrastructure.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#F8FAF9]/60 pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E2E8E5] dark:border-white/10 dark:bg-[#041410]/60">
        <Container className="relative">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1B4C40]/15 bg-[#EEF8D0] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1B4C40] dark:border-[#B3E719]/25 dark:bg-[#B3E719]/15 dark:text-[#B3E719]">
              Uddokta Soft Insights
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#091627] dark:text-white sm:text-5xl">
              Software Architecture, Design &amp; Product Notes
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2] sm:text-lg">
              Deep dives from our engineering and design teams on building dependable
              business software and independent SaaS products.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white/75 py-16 sm:py-20 dark:bg-[#09221B]/45">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogArticles.map((article) => (
              <article
                key={article.slug}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E2E8E5] bg-white transition-all hover:-translate-y-1 hover:border-[#1B4C40]/30 hover:shadow-[0_20px_48px_-20px_rgba(9,22,39,0.14)] dark:border-white/10 dark:bg-[#09221B]"
              >
                <Link
                  href={`/blog/${article.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-[#091627]"
                >
                  <Image
                    src={article.coverImage}
                    alt={article.title}
                    width={800}
                    height={480}
                    unoptimized={article.coverImage.endsWith(".svg")}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#B3E719] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#041410]">
                    {article.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#647671] dark:text-[#88A49B]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(article.publishedAt)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-bold leading-snug text-[#091627] group-hover:text-[#1B4C40] dark:text-white dark:group-hover:text-[#B3E719]">
                    <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                    {article.excerpt}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E2E8E5] pt-4 mt-auto dark:border-white/10">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#647671] dark:text-[#88A49B]">
                      <User className="h-3.5 w-3.5" />
                      {article.author}
                    </span>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#1B4C40] dark:text-[#B3E719]"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
