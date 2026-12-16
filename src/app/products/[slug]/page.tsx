import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/data/products";
import {
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
  createPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";
import { ProductHero } from "@/components/products/ProductHero";
import { ProductOverview } from "@/components/products/ProductOverview";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductFeaturesAndModules } from "@/components/products/ProductFeatures";
import { ProductPricing } from "@/components/products/ProductPricing";
import { ProductBottomSections } from "@/components/products/ProductBottomSections";

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return createPageMetadata({
      title: "Product Not Found | Uddokta Soft",
      description: "The requested software product could not be found.",
      path: `/products/${slug}`,
    });
  }

  return createPageMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/products/${product.slug}`,
    ogImage: product.ogImage,
  });
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const productJsonLd = buildProductJsonLd(product);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Products", url: "/products" },
    { name: product.name, url: `/products/${product.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <ProductHero product={product} />
      <ProductOverview product={product} />
      <ProductGallery
        productName={product.name}
        screenshots={product.screenshots}
      />
      <ProductFeaturesAndModules product={product} />
      <ProductPricing
        productName={product.name}
        productSlug={product.slug}
        plans={product.pricing}
      />
      <ProductBottomSections product={product} />
    </>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
