import { productImage } from "@/lib/product-images";
import type { Product } from "@/lib/types";

export function ProductVisual({ product, detail = false }: { product: Product; detail?: boolean }) {
  const { src, srcSet, reference } = productImage(product);
  return (
    <figure className={detail ? "w-full" : "ink-tag-rect"}>
      <div className={detail ? "studio-shot studio-shot--detail" : "studio-shot"}>
        <img
          src={src}
          srcSet={srcSet}
          sizes={detail ? "(min-width: 1024px) 360px, min(55vw, 520px)" : "(min-width: 640px) 145px, 95px"}
          width={576}
          height={576}
          loading={detail ? "eager" : "lazy"}
          alt={`${product.name} — illustrative image`}
        />
      </div>
      {detail && (
        <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-ink-2">
          <span>Illustration only. Actual packaging may vary.</span>
          {reference && (
            <a href={reference} target="_blank" rel="noopener noreferrer" className="font-semibold text-violet underline underline-offset-4">
              View original photo
            </a>
          )}
        </figcaption>
      )}
    </figure>
  );
}
