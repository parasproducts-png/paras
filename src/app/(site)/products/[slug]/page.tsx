import { ProductFilm } from "@/components/PageFilm";
import { PartnerLogo } from "@/components/PartnerLogo";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  RiCheckboxCircleLine,
  RiArrowRightSLine,
  RiTimeLine,
  RiDownloadLine,
  RiFileTextLine,
  RiBox3Line,
  RiShieldCheckLine,
} from "@remixicon/react";
import { readDb } from "@/lib/db";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailActions } from "@/components/ProductDetailActions";
import { productImage } from "@/lib/product-images";
import { ProductVisual } from "@/components/ProductVisual";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  safeJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = await readDb();
  const product = db.products.find((p) => p.slug === slug);
  if (!product) return { title: "Product not found", robots: { index: false, follow: false } };
  const category = db.categories.find((c) => c.slug === product.categorySlug);
  const brand = db.brands.find((b) => b.slug === product.brandSlug);
  const title = product.seoTitle || `${product.name} (${product.sku})`;
  const description = product.seoDescription || product.shortDescription;
  return buildPageMetadata({
    title,
    description,
    path: `/products/${product.slug}`,
    image: productImage(product).src,
    imageAlt: product.name,
    keywords: [
      product.name,
      product.sku,
      ...(brand ? [brand.name] : []),
      ...(category ? [category.name] : []),
      ...product.applications.slice(0, 3),
    ],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDb();
  const product = db.products.find((p) => p.slug === slug);
  if (!product) notFound();

  const category = db.categories.find((c) => c.slug === product.categorySlug);
  const brand = db.brands.find((b) => b.slug === product.brandSlug);
  const docs = db.documents.filter(
    (d) =>
      d.productId === product.id ||
      (!d.productId && d.categorySlug === product.categorySlug) ||
      d.type === "Catalogue"
  );
  const related = db.products
    .filter((p) => p.id !== product.id && (p.categorySlug === product.categorySlug || p.brandSlug === product.brandSlug))
    .slice(0, 3);

  const productUrl = toAbsoluteUrl(`/products/${product.slug}`);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    ...(category ? [{ name: category.name, path: `/products?category=${category.slug}` }] : []),
    { name: product.name, path: `/products/${product.slug}` },
  ]);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    sku: product.sku,
    mpn: product.sku,
    description: product.description,
    url: productUrl,
    image: [toAbsoluteUrl(productImage(product).src)],
    ...(brand ? { brand: { "@type": "Brand", name: brand.name } } : {}),
    ...(category ? { category: category.name } : {}),
    ...(product.specs.length > 0
      ? {
          additionalProperty: product.specs.map((spec) => ({
            "@type": "PropertyValue",
            name: spec.label,
            value: spec.value,
          })),
        }
      : {}),
    ...(docs.length > 0
      ? {
          subjectOf: docs.slice(0, 4).map((doc) => ({
            "@type": "DigitalDocument",
            name: doc.title,
            encodingFormat: "application/pdf",
            url: toAbsoluteUrl(`/api/documents/${doc.id}/download`),
          })),
        }
      : {}),
  };

  return (
    <div className="min-h-screen bg-paper pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(productJsonLd) }}
      />

      <div className="border-b border-rule bg-paper-2">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-1.5 px-4 py-3.5 text-[13px] text-muted sm:px-6 lg:px-8"
        >
          <Link href="/" className="hover:text-ink">Home</Link>
          <RiArrowRightSLine className="h-3.5 w-3.5" />
          <Link href="/products" className="hover:text-ink">Products</Link>
          {category && (
            <>
              <RiArrowRightSLine className="h-3.5 w-3.5" />
              <Link href={`/products?category=${category.slug}`} className="hover:text-ink">
                {category.name}
              </Link>
            </>
          )}
          {category && product.subCategory && (
            <>
              <RiArrowRightSLine className="h-3.5 w-3.5" />
              <Link
                href={`/products?category=${category.slug}&sub=${encodeURIComponent(product.subCategory)}`}
                className="hover:text-ink"
              >
                {product.subCategory}
              </Link>
            </>
          )}
          <RiArrowRightSLine className="h-3.5 w-3.5" />
          <span className="font-mono text-[12px] text-accent">{product.sku}</span>
        </nav>
      </div>

      <ProductFilm category={product.categorySlug} name={product.name} />

      <div className="mx-auto max-w-[1440px] px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            {(() => {
              const { src: detailImgSrc, srcSet } = productImage(product);
              if (srcSet) return <ProductVisual product={product} detail />;
              const isPackShot =
                detailImgSrc.startsWith("/images/catalogue/") ||
                detailImgSrc.startsWith("/uploads/");
              const toneMap: Record<string, { pigment: string; soft: string }> = {
                "inks-and-varnish": { pigment: "var(--color-cyan)", soft: "var(--ps-cyan-rim)" },
                "rubber-blankets": { pigment: "var(--color-yellow)", soft: "var(--ps-lime-rim)" },
                "ctp-plates": { pigment: "var(--color-cyan)", soft: "var(--ps-cyan-rim)" },
                "packaging-adhesives-hotmelt": { pigment: "var(--ps-coral-rim)", soft: "var(--color-yellow)" },
                "stitching-wire": { pigment: "var(--color-yellow)", soft: "var(--ps-lime-rim)" },
                "plotter-paper-roll": { pigment: "var(--color-success)", soft: "var(--ps-lime-rim)" },
                "thermal-lamination-roll": { pigment: "var(--color-yellow)", soft: "var(--color-accent)" },
                "pet-pp-films": { pigment: "var(--color-success)", soft: "var(--ps-lime-rim)" },
                "backlit-laser-inkjet-label-face-films": { pigment: "var(--color-cyan)", soft: "var(--ps-cyan-rim)" },
                "digital-stickers-allied-products": { pigment: "var(--color-magenta)", soft: "var(--ps-coral-rim)" },
              };
              const stageTone = toneMap[product.categorySlug] || {
                pigment: "var(--color-accent)",
                soft: "var(--ps-violet-rim)",
              };
              return (
                <div
                  style={{
                    ["--tag-pigment" as string]: stageTone.pigment,
                    ["--tag-soft" as string]: stageTone.soft,
                  }}
                  className={
                    isPackShot
                      ? "product-stage product-stage--hero aspect-[4/3] w-full"
                      : "overflow-hidden rounded-2xl border border-rule bg-paper-2"
                  }
                >
                  <img
                    src={detailImgSrc}
                    alt={`${product.name} — ${brand ? brand.name : "Paras Products"} ${category ? category.name : "printing consumable"}`}
                    width={800}
                    height={600}
                    className={
                      isPackShot
                        ? "rounded-lg object-contain"
                        : "photo-editorial aspect-[4/3] w-full object-cover"
                    }
                  />
                </div>
              );
            })()}

            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-rule pt-5 text-[13px]">
              <div>
                <RiShieldCheckLine className="h-4 w-4 text-accent" />
                <dt className="mt-2 font-semibold text-ink">Sealed stock</dt>
              </div>
              <div>
                <RiTimeLine className="h-4 w-4 text-accent" />
                <dt className="mt-2 font-semibold text-ink">Fast dispatch</dt>
              </div>
              <div>
                <RiFileTextLine className="h-4 w-4 text-accent" />
                <dt className="mt-2 font-semibold text-ink">TDS available</dt>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-4 text-[13px]">
              {brand && (
                <Link href={`/products?brand=${brand.slug}`} className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
                  <PartnerLogo brand={brand} compact />
                  {brand.name}
                </Link>
              )}
              {category && (
                <Link href={`/products?category=${category.slug}`} className="text-muted hover:text-ink">
                  {category.name}
                </Link>
              )}
              {category && product.subCategory && (
                <Link
                  href={`/products?category=${category.slug}&sub=${encodeURIComponent(product.subCategory)}`}
                  className="rounded-full border border-rule bg-paper-2 px-2.5 py-0.5 text-[12px] font-medium text-ink-2 hover:border-accent hover:text-ink"
                >
                  {product.subCategory}
                </Link>
              )}
              <span className="font-mono text-[12px] text-muted">{product.sku}</span>
            </div>

            <p className="mt-4 max-w-[60ch] text-[16px] leading-relaxed text-ink-2">
              {product.description}
            </p>

            <div className="luminous-panel mt-6 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                <span className="font-semibold text-ink">Get quotation</span>
                <span className="text-ink-2">{product.leadTime}</span>
              </div>
              <p className="mt-1.5 text-[13px] text-muted">
                Share your required quantity and location for a tailored B2B quote.
              </p>
            </div>

            <ProductDetailActions
              productId={product.id}
              productName={product.name}
              productSku={product.sku}
              whatsappNumber={db.settings.whatsappNumber}
              phoneRaw={db.settings.phoneRaw}
            />

            {product.packSizes.length > 0 && (
              <div className="mt-7">
                <p className="flex items-center gap-1.5 text-[13px] font-semibold text-ink">
                  <RiBox3Line className="h-4 w-4 text-accent" />
                  Available pack sizes
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.packSizes.map((pack) => (
                    <span key={pack} className="rounded-full border border-rule bg-paper-2 px-3.5 py-1.5 text-[13px] text-ink-2">
                      {pack}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 data-aos="ink-title" className="text-2xl font-bold text-ink">Technical specifications</h2>
            <dl className="mt-5 divide-y divide-rule border-y border-rule">
              {product.specs.map((spec) => (
                <div key={spec.label} className="grid grid-cols-12 gap-4 py-3.5 text-[14px]">
                  <dt className="col-span-5 font-semibold text-ink">{spec.label}</dt>
                  <dd className="col-span-7 font-mono text-[13px] text-ink-2">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-[16px] font-semibold text-ink">Key performance features</h3>
                <ul className="mt-4 space-y-2.5 text-[14px] text-ink-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <RiCheckboxCircleLine className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-[16px] font-semibold text-ink">Substrates and applications</h3>
                <div className="mt-4 space-y-4 text-[14px] text-ink-2">
                  <div>
                    <p className="text-[13px] text-muted">Recommended substrates</p>
                    <p className="mt-1 text-ink">{product.substrates.join(", ")}</p>
                  </div>
                  <div>
                    <p className="text-[13px] text-muted">Ideal applications</p>
                    <p className="mt-1 text-ink">{product.applications.join(", ")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 data-aos="ink-title" className="text-2xl font-bold text-ink">Datasheets and downloads</h2>
            <div className="mt-5 divide-y divide-rule border-y border-rule">
              {docs.slice(0, 4).map((doc) => (
                <a
                  key={doc.id}
                  href={`/api/documents/${doc.id}/download`}
                  className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-accent"
                >
                  <div>
                    <p className="text-[15px] font-semibold text-ink">{doc.title}</p>
                    <p className="mt-0.5 text-[13px] text-muted">
                      {doc.type}, <span className="font-mono text-[12px]">{doc.code}</span>
                    </p>
                  </div>
                  <RiDownloadLine className="h-5 w-5 shrink-0 text-accent" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-20">
            <h2 data-aos="ink-title" className="text-2xl font-bold text-ink">Related products</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  category={db.categories.find((c) => c.slug === p.categorySlug)}
                  brand={db.brands.find((b) => b.slug === p.brandSlug)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
