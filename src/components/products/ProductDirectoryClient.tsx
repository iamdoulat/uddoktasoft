"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpDown, RotateCcw, Search, Sparkles, Tag } from "lucide-react";
import type { SoftwareProduct } from "@/types/product";
import { ProductCard } from "@/components/products/ProductCard";

type SortMode = "featured" | "name-asc" | "status-live";

export function ProductDirectoryClient({
  allProducts,
  categories,
  allTags,
}: {
  allProducts: SoftwareProduct[];
  categories: string[];
  allTags: string[];
}) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "All";

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    categories.includes(initialCategory) ? initialCategory : "All"
  );
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [visibleCount, setVisibleCount] = useState(6);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = allProducts.filter((product) => {
      if (onlyFeatured && !product.featured) return false;
      if (selectedCategory !== "All" && product.category !== selectedCategory) {
        return false;
      }
      if (selectedTag !== "All" && !product.tags.includes(selectedTag)) {
        return false;
      }
      if (q) {
        const hay = `${product.name} ${product.tagline} ${product.shortDescription} ${product.category} ${product.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "status-live") {
        const order = { Live: 0, Beta: 1, Upcoming: 2 };
        return order[a.status] - order[b.status];
      }
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      if ((a.popular ?? false) !== (b.popular ?? false)) {
        return a.popular ? -1 : 1;
      }
      return a.name.localeCompare(b.name);
    });
  }, [allProducts, onlyFeatured, query, selectedCategory, selectedTag, sortBy]);

  const visibleProducts = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("All");
    setSelectedTag("All");
    setOnlyFeatured(false);
    setSortBy("featured");
    setVisibleCount(6);
  };

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="rounded-3xl border border-[#E2E8E5] bg-white p-5 sm:p-6 shadow-[0_14px_38px_-18px_rgba(9,22,39,0.1)] dark:border-white/10 dark:bg-[#09221B]">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Search Input */}
          <div className="relative lg:col-span-5">
            <label htmlFor="product-search" className="sr-only">
              Search software products by name or keyword
            </label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#647671] dark:text-[#88A49B]" />
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(6);
              }}
              placeholder="Search products by name, module, or technology..."
              className="h-11 w-full rounded-full border border-[#E2E8E5] bg-[#F8FAF9] pl-11 pr-4 text-sm text-[#091627] placeholder:text-[#647671] focus:border-[#1B4C40] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#041410] dark:text-white dark:placeholder:text-[#88A49B] dark:focus:border-[#B3E719]"
            />
          </div>

          {/* Category Select */}
          <div className="lg:col-span-3">
            <label htmlFor="category-filter" className="sr-only">
              Filter by category
            </label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setVisibleCount(6);
              }}
              className="h-11 w-full rounded-full border border-[#E2E8E5] bg-[#F8FAF9] px-4 text-sm font-semibold text-[#091627] focus:border-[#1B4C40] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#041410] dark:text-white dark:focus:border-[#B3E719] cursor-pointer"
            >
              <option value="All">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Select */}
          <div className="lg:col-span-2">
            <label htmlFor="sort-products" className="sr-only">
              Sort products
            </label>
            <div className="relative">
              <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#647671] dark:text-[#88A49B]" />
              <select
                id="sort-products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                className="h-11 w-full rounded-full border border-[#E2E8E5] bg-[#F8FAF9] pl-9 pr-4 text-sm font-semibold text-[#091627] focus:border-[#1B4C40] focus:bg-white focus:outline-none dark:border-white/12 dark:bg-[#041410] dark:text-white dark:focus:border-[#B3E719] cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="status-live">Live First</option>
                <option value="name-asc">Name A–Z</option>
              </select>
            </div>
          </div>

          {/* Featured Toggle */}
          <div className="flex items-center gap-2 lg:col-span-2 lg:justify-end">
            <button
              type="button"
              onClick={() => {
                setOnlyFeatured((prev) => !prev);
                setVisibleCount(6);
              }}
              aria-pressed={onlyFeatured}
              className={`inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full border px-4 text-xs font-bold transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] cursor-pointer ${
                onlyFeatured
                  ? "border-[#1B4C40] bg-[#EEF8D0] text-[#1B4C40] shadow-xs dark:border-[#B3E719] dark:bg-[#B3E719] dark:text-[#041410]"
                  : "border-[#E2E8E5] bg-white text-[#4A5D58] hover:border-[#1B4C40]/40 hover:bg-[#F8FAF9] dark:border-white/12 dark:bg-[#041410] dark:text-[#B5C9C2] dark:hover:border-[#B3E719]/50 dark:hover:bg-[#0D2B22] dark:hover:text-white"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Featured Only
            </button>
          </div>
        </div>

        {/* Tag Filter Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E2E8E5] pt-4 dark:border-white/10">
          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#647671] dark:text-[#88A49B] mr-1">
            <Tag className="h-3 w-3" />
            Tags:
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedTag("All");
              setVisibleCount(6);
            }}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] cursor-pointer ${
              selectedTag === "All"
                ? "bg-[#091627] text-white dark:bg-[#B3E719] dark:text-[#041410]"
                : "bg-[#F1F5F3] text-[#4A5D58] hover:bg-[#E2E8E5] dark:bg-[#0D2B22] dark:text-[#B5C9C2] dark:hover:bg-[#1B4C40] dark:hover:text-white"
            }`}
          >
            All
          </button>
          {allTags.slice(0, 10).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setSelectedTag(tag);
                setVisibleCount(6);
              }}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] cursor-pointer ${
                selectedTag === tag
                  ? "bg-[#1B4C40] text-white dark:bg-[#B3E719] dark:text-[#041410]"
                  : "bg-[#F1F5F3] text-[#4A5D58] hover:bg-[#E2E8E5] dark:bg-[#0D2B22] dark:text-[#B5C9C2] dark:hover:bg-[#1B4C40] dark:hover:text-white"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Count & Reset Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[#4A5D58] dark:text-[#B5C9C2]">
          Showing{" "}
          <span className="font-bold text-[#091627] dark:text-white">
            {visibleProducts.length}
          </span>{" "}
          of{" "}
          <span className="font-bold text-[#091627] dark:text-white">
            {filtered.length}
          </span>{" "}
          software {filtered.length === 1 ? "product" : "products"}
        </p>

        {(query || selectedCategory !== "All" || selectedTag !== "All" || onlyFeatured) && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8E5] bg-white px-4 py-1.5 text-xs font-bold text-[#091627] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-[#1B4C40]/35 hover:bg-[#F1F5F3] dark:border-white/15 dark:bg-[#09221B] dark:text-white dark:hover:bg-[#0D2B22] dark:hover:border-[#B3E719]/50 dark:hover:text-[#B3E719] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Filters
          </button>
        )}
      </div>

      {/* Results Grid */}
      {visibleProducts.length === 0 ? (
        <div className="rounded-3xl border border-[#E2E8E5] bg-white p-12 text-center dark:border-white/10 dark:bg-[#09221B]">
          <p className="text-lg font-bold text-[#091627] dark:text-white">
            No software products match your current filter.
          </p>
          <p className="mt-2 text-sm text-[#4A5D58] dark:text-[#B5C9C2]">
            Try clearing the search query or switching to all categories.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#091627] px-6 py-2.5 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-[#1B4C40] dark:bg-[#B3E719] dark:text-[#041410] dark:hover:bg-[#1B4C40] dark:hover:text-[#B3E719] cursor-pointer"
          >
            Show All Products
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="inline-flex items-center gap-2 rounded-full border border-[#091627]/15 bg-white px-7 py-3 text-sm font-bold text-[#091627] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-[#1B4C40] hover:bg-[#EEF8D0] hover:shadow-[0_14px_28px_-10px_rgba(27,76,64,0.22)] dark:border-white/15 dark:bg-[#09221B] dark:text-white dark:hover:border-[#B3E719] dark:hover:bg-[#0D2B22] dark:hover:text-[#B3E719] dark:hover:shadow-[0_14px_28px_-10px_rgba(179,231,25,0.22)] cursor-pointer"
              >
                Load More Products ({filtered.length - visibleProducts.length} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
