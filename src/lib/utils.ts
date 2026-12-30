export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const digits = phoneDigits.replace(/\D/g, "") || "917587653077";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatPhoneDisplay(phoneDigits: string): string {
  const digits = phoneDigits.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return phoneDigits;
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function safeImageSrc(src: string | undefined, fallback = "/images/cat-offset-inks.jpg"): string {
  if (!src) return fallback;
  if (src.startsWith("/") || src.startsWith("https://") || src.startsWith("http://")) return src;
  return fallback;
}
