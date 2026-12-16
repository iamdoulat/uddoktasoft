"use client";

import { useState } from "react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ThemePillButton } from "@/components/shared/ThemePillButton";
import { ProductCard } from "@/components/products/ProductCard";
import { products } from "@/data/products";

const filterCategories = [
  "All Featured",
  "Business Management Software",
  "Communication Platforms",
  "Education Management Software",
  "ERP Solutions",
  "SaaS Applications",
];

export function FeaturedProductsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All Featured");

  const featuredProducts = products.filter((p) => p.featured);
  const displayed =
    selectedCategory === "All Featured"
      ? featuredProducts
      : products.filter((p) => p.category === selectedCategory);

  return (
    <section className="bg-white/75 py-20 lg:py-28 border-t border-[#E2E8E5] dark:border-white/10 dark:bg-[#09221B]/45">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Featured Products"
            title="Independent Software Suites Built for Real Operations"
            description="Every software product in our portfolio is designed, engineered, and continuously maintained in-house by Uddokta Soft."
          />

          <ThemePillButton href="/products" size="md" className="w-fit shrink-0">
            Explore All Software
          </ThemePillButton>
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter featured products by category"
        >
          {filterCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-[#1B4C40] text-white shadow-sm dark:bg-[#B3E719] dark:text-[#041410]"
                    : "border border-[#E2E8E5] bg-[#F8FAF9] text-[#4A5D58] hover:border-[#1B4C40]/30 hover:text-[#091627] dark:border-white/12 dark:bg-[#09221B] dark:text-[#B5C9C2] dark:hover:border-[#B3E719]/40 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid: 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {displayed.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
