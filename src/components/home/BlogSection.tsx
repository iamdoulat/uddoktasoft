import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/shared/AnimatedSection";
import { blogArticles } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export function BlogSection() {
  return (
    <section className="bg-white/75 py-20 lg:py-28 border-t border-[#E2E8E5] dark:border-white/10 dark:bg-[#09221B]/45">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Latest Insights"
            title="Engineering Notes & Product Thinking"
            description="Practical perspectives from the Uddokta Soft team on SaaS architecture, design systems, and dependable software delivery."
          />

          <Link
            href="/blog"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#091627]/15 bg-[#F8FAF9] px-6 py-3 text-sm font-bold text-[#091627] transition-all hover:border-[#1B4C40] hover:bg-[#EEF8D0] dark:border-white/15 dark:bg-[#09221B] dark:text-white dark:hover:border-[#B3E719]"
          >
            <span>View All Articles</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {blogArticles.map((article) => (
            <StaggerItem key={article.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E2E8E5] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#1B4C40]/30 hover:shadow-[0_20px_48px_-20px_rgba(9,22,39,0.14)] dark:border-white/10 dark:bg-[#09221B] dark:hover:border-[#B3E719]/40">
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
                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#647671] dark:text-[#88A49B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(article.publishedAt)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5" />
                      {article.author}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold leading-snug text-[#091627] group-hover:text-[#1B4C40] transition-colors dark:text-[#F4F8F6] dark:group-hover:text-[#B3E719]">
                    <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                  </h3>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4A5D58] dark:text-[#B5C9C2]">
                    {article.excerpt}
                  </p>

                  <div className="mt-6 pt-3 mt-auto">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#091627] group-hover:text-[#1B4C40] dark:text-[#B3E719]"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
