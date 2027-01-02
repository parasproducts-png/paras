"use client";

import { ThemeToggle } from "@/components/Theme";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  RiAwardLine,
  RiCalendarLine,
  RiExternalLinkLine,
  RiFileTextLine,
  RiInboxLine,
  RiDashboardLine,
  RiLoader4Line,
  RiLogoutBoxRLine,
  RiBox3Line,
  RiPencilLine,
  RiAddLine,
  RiSaveLine,
  RiSettings3Line,
  RiDeleteBinLine,
  RiUploadCloud2Line,
  RiCloseLine,
  RiSearchLine,
  RiRadarLine,
  RiImageLine,
  RiGlobalLine,
} from "@remixicon/react";
import { BrandMark } from "./BrandMark";
import { buildWhatsAppUrl, safeImageSrc } from "@/lib/utils";
import { productImage, selectedImageUrl } from "@/lib/product-images";
import { divisionImage } from "@/lib/division-images";
import type { Database, Product } from "@/lib/types";

type MediaItem = { url: string; name: string; group: string };

type Tab =
  | "overview"
  | "products"
  | "enquiries"
  | "brands"
  | "documents"
  | "events"
  | "settings";

type ToastState = { message: string; kind: "ok" | "error" } | null;

const inputCls = "field-input !min-h-[40px] !py-2 text-[13.5px]";
const textareaCls = "field-input !py-2.5 text-[13.5px]";
const selectCls = "field-input !min-h-[40px] !py-2 text-[13.5px]";

export function AdminDashboardClient({
  initialData,
  adminEmail,
}: {
  initialData: Database;
  adminEmail: string;
}) {
  const router = useRouter();
  const [data, setData] = useState<Database>(initialData);
  const [tab, setTab] = useState<Tab>("overview");
  const [toast, setToast] = useState<ToastState>(null);
  const [busy, setBusy] = useState(false);
  const [indexBusy, setIndexBusy] = useState(false);
  const [publishBusy, setPublishBusy] = useState(false);
  const [productQuery, setProductQuery] = useState("");
  const [productCatFilter, setProductCatFilter] = useState("all");
  const [enquiryFilter, setEnquiryFilter] = useState<string>("All");
  const [mediaOpen, setMediaOpen] = useState(false);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [mediaQuery, setMediaQuery] = useState("");
  const [mediaLoading, setMediaLoading] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Product Editor state
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [specsText, setSpecsText] = useState("");
  const [packText, setPackText] = useState("");
  const [substratesText, setSubstratesText] = useState("");
  const [appsText, setAppsText] = useState("");
  const [featuresText, setFeaturesText] = useState("");

  // Quick add / edit states
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [newCat, setNewCat] = useState({
    name: "",
    shortDescription: "",
    description: "",
    image: "/images/cat-offset-inks.jpg",
  });
  const [editingBrandId, setEditingBrandId] = useState<string | null>(null);
  const [newBrand, setNewBrand] = useState({
    name: "",
    origin: "India",
    tagline: "",
    description: "",
    monogram: "",
    website: "",
    accentColor: "#0B1F3A",
    specialties: "",
  });
  const [newDoc, setNewDoc] = useState({
    title: "",
    code: "",
    type: "TDS" as "Catalogue" | "TDS" | "MSDS" | "Brochure" | "Guide",
    categorySlug: "",
    description: "",
    fileUrl: "",
    uploadedFileName: "",
    fileSizeLabel: "Generated PDF",
  });
  const [newEvent, setNewEvent] = useState({
    title: "",
    dateLabel: "",
    startDate: "2027-02-01",
    endDate: "2027-02-03",
    venue: "",
    city: "",
    booth: "",
    category: "Exhibition",
    status: "Upcoming" as "Upcoming" | "Ongoing" | "Past",
    description: "",
  });
  const [settingsForm, setSettingsForm] = useState(initialData.settings);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!editingProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEditingProduct(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editingProduct]);

  const notify = (message: string, kind: "ok" | "error" = "ok") => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ message, kind });
    toastTimer.current = setTimeout(() => setToast(null), 3600);
  };

  const apiCall = async (
    url: string,
    init?: RequestInit
  ): Promise<{ ok: boolean; json: Record<string, unknown> }> => {
    try {
      const res = await fetch(url, init);
      if (res.status === 401) {
        router.replace("/admin/login");
        return { ok: false, json: { error: "Session expired" } };
      }
      const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
      if (!res.ok) {
        notify(String(json.error || `Request failed (${res.status})`), "error");
        return { ok: false, json };
      }
      return { ok: true, json };
    } catch {
      notify("Network error. Please retry.", "error");
      return { ok: false, json: {} };
    }
  };

  const refreshAll = async () => {
    const res = await apiCall("/api/admin/overview");
    if (res.ok && res.json.data) {
      const next = res.json.data as Database;
      setData(next);
      setSettingsForm(next.settings);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };

  const handleIndexNow = async () => {
    setIndexBusy(true);
    try {
      const res = await apiCall("/api/admin/indexnow", { method: "POST" });
      if (res.ok) {
        notify(`Submitted ${String(res.json.submitted ?? 0)} URLs to IndexNow.`);
      } else if (res.json.reason) {
        notify(String(res.json.reason), "error");
      }
    } finally {
      setIndexBusy(false);
    }
  };

  const handlePublishLive = async () => {
    setPublishBusy(true);
    try {
      const res = await apiCall("/api/admin/publish", { method: "POST" });
      if (res.ok) {
        notify("Published! All live site pages are now refreshed.");
      }
    } finally {
      setPublishBusy(false);
    }
  };

  const openMediaLibrary = async () => {
    setMediaOpen(true);
    if (mediaLoading) return;
    setMediaLoading(true);
    try {
      const res = await apiCall("/api/admin/media");
      if (res.ok && Array.isArray(res.json.images)) {
        setMediaItems(res.json.images as MediaItem[]);
      }
    } finally {
      setMediaLoading(false);
    }
  };

  const openNewProduct = () => {
    setMediaOpen(false);
    setMediaQuery("");
    setEditingProduct({
      name: "",
      sku: "",
      slug: "",
      categorySlug: data.categories[0]?.slug || "",
      subCategory: "",
      brandSlug: data.brands[0]?.slug || "",
      shortDescription: "",
      description: "",
      image: "/images/cat-offset-inks.jpg",
      indicativeMrp: null,
      mrpUnit: "per kg",
      showMrp: false,
      mrpNote: "",
      leadTime: "Confirm availability on enquiry",
      featured: false,
      inStock: true,
      seoTitle: "",
      seoDescription: "",
    });
    setSpecsText("Type: Standard\nApplication: Offset Printing");
    setPackText("On request");
    setSubstratesText("Coated Paper, Carton Board");
    setAppsText("Commercial Printing");
    setFeaturesText("Consistent press performance");
  };

  const productText = (p: Product) => ({
    specs: p.specs.map((s) => `${s.label}: ${s.value}`).join("\n"),
    packs: p.packSizes.join(", "),
    substrates: p.substrates.join(", "),
    apps: p.applications.join(", "),
    features: p.features.join("\n"),
  });

  const openEditProduct = (p: Product) => {
    setMediaOpen(false);
    setMediaQuery("");
    setEditingProduct({ ...p, image: productImage(p).src });
    const fields = productText(p);
    setSpecsText(fields.specs);
    setPackText(fields.packs);
    setSubstratesText(fields.substrates);
    setAppsText(fields.apps);
    setFeaturesText(fields.features);
  };

  const uploadFile = async (file: File, kind: "image" | "document") => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("kind", kind);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || "Upload failed");
    return json;
  };

  const saveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    setBusy(true);
    try {
      const specs = specsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const idx = line.indexOf(":");
          return idx > 0
            ? { label: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() }
            : { label: line, value: "Standard" };
        });

      const existing = data.products.find(p => p.id === editingProduct.id);
      const image = selectedImageUrl(editingProduct.image ?? "");
      const fields = existing && productText(existing);
      const imageOnly = existing && fields && image !== productImage(existing).src &&
        (Object.keys(editingProduct) as (keyof Product)[]).every(
          key => key === "image" || editingProduct[key] === existing[key]
        ) && specsText === fields.specs && packText === fields.packs &&
        substratesText === fields.substrates && appsText === fields.apps && featuresText === fields.features;
      const payload = {
        ...editingProduct,
        image: existing && productImage(existing).src === image ? existing.image : image,
        subCategory: editingProduct.subCategory?.trim() || null,
        packSizes: packText.split(",").map((s) => s.trim()).filter(Boolean),
        substrates: substratesText.split(",").map((s) => s.trim()).filter(Boolean),
        applications: appsText.split(",").map((s) => s.trim()).filter(Boolean),
        features: featuresText.split("\n").map((s) => s.trim()).filter(Boolean),
        specs,
      };

      const isEdit = Boolean(editingProduct.id);
      const res = await apiCall(
        isEdit ? `/api/admin/products/${editingProduct.id}` : "/api/admin/products",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(imageOnly ? { image } : payload),
        }
      );
      if (res.ok) {
        setEditingProduct(null);
        setMediaOpen(false);
        await refreshAll();
        notify(
          isEdit
            ? "Product updated & published to live site."
            : "Product added & published to live site."
        );
      }
    } finally {
      setBusy(false);
    }
  };

  const deleteProduct = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}" permanently?`)) return;
    const res = await apiCall(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      await refreshAll();
      notify("Product deleted.");
    }
  };

  const updateEnquiryStatus = async (
    id: string,
    status: "New" | "In Progress" | "Quoted" | "Closed"
  ) => {
    const res = await apiCall(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await refreshAll();
      notify("Enquiry status updated.");
    }
  };

  const deleteEnquiry = async (id: string, company: string) => {
    if (!confirm(`Remove enquiry from "${company}"?`)) return;
    const res = await apiCall(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      await refreshAll();
      notify("Enquiry removed.");
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await apiCall("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settingsForm),
      });
      if (res.ok) {
        await refreshAll();
        notify("Company and Ink Kitchen settings saved.");
      }
    } finally {
      setBusy(false);
    }
  };

  const newEnquiryCount = data.enquiries.filter((e) => e.status === "New").length;

  const filteredProducts = data.products.filter((p) => {
    if (productCatFilter !== "all" && p.categorySlug !== productCatFilter) return false;
    const q = productQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      (p.subCategory || "").toLowerCase().includes(q) ||
      p.brandSlug.toLowerCase().includes(q) ||
      p.categorySlug.toLowerCase().includes(q)
    );
  });

  const filteredMedia = mediaItems.filter((item) => {
    const q = mediaQuery.trim().toLowerCase();
    if (!q) return true;
    return item.name.toLowerCase().includes(q) || item.group.toLowerCase().includes(q);
  });

  const filteredEnquiries = data.enquiries.filter((e) =>
    enquiryFilter === "All" ? true : e.status === enquiryFilter
  );

  const navItems: {
    id: Tab;
    label: string;
    icon: typeof RiDashboardLine;
    badge?: number;
  }[] = [
    { id: "overview", label: "Overview", icon: RiDashboardLine },
    { id: "products", label: "Products", icon: RiBox3Line, badge: data.products.length },
    { id: "enquiries", label: "Enquiries", icon: RiInboxLine, badge: newEnquiryCount },
    { id: "brands", label: "Brands & Cats", icon: RiAwardLine },
    { id: "documents", label: "Catalogues", icon: RiFileTextLine },
    { id: "events", label: "Events", icon: RiCalendarLine },
    { id: "settings", label: "Settings", icon: RiSettings3Line },
  ];

  return (
    <div className="min-h-screen bg-paper text-ink lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      {/* Sidebar / Mobile sticky top header */}
      <aside className="sticky top-0 z-30 flex flex-col border-b border-rule bg-paper-2 text-ink-2 lg:h-screen lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3.5 lg:block lg:p-5">
          <div className="flex items-center justify-between gap-3">
            <BrandMark />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Sign out"
                title="Sign out"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-danger-bg text-danger lg:hidden"
              >
                <RiLogoutBoxRLine className="h-4 w-4" />
              </button>
            </div>
          </div>
          <p className="mt-3 hidden truncate rounded-lg border border-rule bg-paper px-2.5 py-1.5 font-mono text-[11px] text-accent lg:block">
            {adminEmail}
          </p>
        </div>

        <nav
          aria-label="Admin sections"
          className="cat-tabs flex gap-1 overflow-x-auto px-3 py-2 lg:flex-1 lg:flex-col lg:space-y-1 lg:overflow-y-auto lg:p-3"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-[13.5px] font-semibold transition-colors lg:w-full lg:py-2.5 lg:text-[14px] ${
                tab === item.id
                  ? "bg-primary text-primary-ink"
                  : "text-ink-2 hover:bg-paper hover:text-ink"
              }`}
            >
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </span>
              {item.badge !== undefined && item.badge > 0 && (
                <span
                  className={`font-mono text-[11.5px] tabular-nums ${
                    tab === item.id ? "opacity-85" : "text-accent"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="hidden space-y-2 border-t border-rule p-4 lg:block">
          <button
            type="button"
            disabled={publishBusy}
            onClick={handlePublishLive}
            className="btn-primary min-h-[40px] w-full gap-2 px-4 text-[13px]"
          >
            {publishBusy ? (
              <RiLoader4Line className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <RiGlobalLine className="h-3.5 w-3.5" />
            )}
            Publish to live site
          </button>
          <Link
            href="/"
            target="_blank"
            className="btn-secondary min-h-[40px] w-full gap-2 px-4 text-[13px]"
          >
            View live site
            <RiExternalLinkLine className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full bg-danger-bg px-4 text-[13px] font-semibold text-danger transition-opacity hover:opacity-90"
          >
            <RiLogoutBoxRLine className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>
      </aside>

      <main className="min-w-0 p-4 sm:p-6 lg:p-8">
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className={`fixed right-4 top-4 z-[500] rounded-xl border px-4 py-3 text-[13.5px] font-semibold sm:right-6 sm:top-6 ${
              toast.kind === "error"
                ? "border-danger bg-danger-bg text-danger"
                : "border-rule-strong bg-paper-3 text-ink"
            }`}
          >
            {toast.message}
          </div>
        )}

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-ink">Dashboard overview</h1>
                <p className="mt-1 text-[14px] text-ink-2">
                  Manage catalogue items, photos, specs, Ink Matching Centre content, technical PDFs, and enquiries.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={publishBusy}
                  onClick={handlePublishLive}
                  className="btn-secondary min-h-[40px] gap-2 px-4 text-[13px]"
                >
                  {publishBusy ? (
                    <RiLoader4Line className="h-4 w-4 animate-spin" />
                  ) : (
                    <RiGlobalLine className="h-4 w-4" />
                  )}
                  Publish live
                </button>
                <button
                  type="button"
                  disabled={indexBusy}
                  onClick={handleIndexNow}
                  className="btn-secondary min-h-[40px] gap-2 px-4 text-[13px]"
                >
                  {indexBusy ? (
                    <RiLoader4Line className="h-4 w-4 animate-spin" />
                  ) : (
                    <RiRadarLine className="h-4 w-4" />
                  )}
                  Ping IndexNow
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab("products");
                    openNewProduct();
                  }}
                  className="btn-primary min-h-[40px] gap-2 px-4 text-[13px]"
                >
                  <RiAddLine className="h-4 w-4" />
                  Add product
                </button>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {[
                { label: "Total products", val: data.products.length, action: () => setTab("products") },
                { label: "New enquiries", val: newEnquiryCount, action: () => setTab("enquiries") },
                { label: "Brand partners", val: data.brands.length, action: () => setTab("brands") },
                { label: "Technical PDFs", val: data.documents.length, action: () => setTab("documents") },
              ].map((k) => (
                <button
                  key={k.label}
                  type="button"
                  onClick={k.action}
                  className="surface-card surface-card-interactive p-5 text-left sm:p-6"
                >
                  <p className="text-[12.5px] text-muted sm:text-[13px]">{k.label}</p>
                  <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-ink sm:text-3xl">
                    {k.val}
                  </p>
                </button>
              ))}
            </div>

            <div className="surface-card mt-8 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-ink">Latest enquiries</h2>
                <button
                  type="button"
                  onClick={() => setTab("enquiries")}
                  className="link-glide text-[13px] font-semibold text-accent"
                >
                  Manage all
                </button>
              </div>
              <div className="mt-4 divide-y divide-rule">
                {data.enquiries.length === 0 ? (
                  <p className="py-6 text-center text-[13.5px] text-muted">No enquiries yet.</p>
                ) : (
                  data.enquiries.slice(0, 5).map((e) => (
                    <div
                      key={e.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-3 text-[14px]"
                    >
                      <div className="min-w-0">
                        <span className="font-semibold text-ink">{e.company}</span>
                        <span className="ml-2 text-[13px] text-muted">
                          {e.name}, {e.type}
                        </span>
                        <p className="truncate text-[13px] text-ink-2">
                          {e.productName || e.shadeRef || e.message.slice(0, 75)}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-rule bg-paper px-2.5 py-1 text-[12px] font-semibold text-accent">
                        {e.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {tab === "products" && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-ink">
                  Products &amp; Images ({filteredProducts.length})
                </h1>
                <p className="mt-1 text-[14px] text-ink-2">
                  Edit SKUs, photos, sub-categories, technical specs, pack sizes, and publish directly to the live site.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={publishBusy}
                  onClick={handlePublishLive}
                  className="btn-secondary min-h-[40px] gap-2 px-4 text-[13px]"
                >
                  {publishBusy ? (
                    <RiLoader4Line className="h-4 w-4 animate-spin" />
                  ) : (
                    <RiGlobalLine className="h-4 w-4" />
                  )}
                  Publish live
                </button>
                <button
                  type="button"
                  onClick={openNewProduct}
                  className="btn-primary min-h-[40px] gap-2 px-5 text-[13.5px]"
                >
                  <RiAddLine className="h-4 w-4" />
                  Add product
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-12">
              <div className="relative sm:col-span-7">
                <RiSearchLine className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  type="search"
                  value={productQuery}
                  onChange={(e) => setProductQuery(e.target.value)}
                  placeholder="Search by SKU, name, sub-category, brand..."
                  className={`${inputCls} !pl-10`}
                />
              </div>
              <div className="sm:col-span-5">
                <select
                  aria-label="Filter products by category"
                  value={productCatFilter}
                  onChange={(e) => setProductCatFilter(e.target.value)}
                  className={selectCls}
                >
                  <option value="all">All categories ({data.products.length})</option>
                  {data.categories.map((c) => {
                    const count = data.products.filter((p) => p.categorySlug === c.slug).length;
                    return (
                      <option key={c.id} value={c.slug}>
                        {c.name} ({count})
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>

            <div className="mt-5 overflow-x-auto rounded-2xl border border-rule bg-paper-2">
              <table className="w-full min-w-[740px] text-left text-[13.5px]">
                <thead className="border-b border-rule bg-paper-3 text-[12.5px] font-semibold text-ink">
                  <tr>
                    <th className="px-4 py-3">Photo</th>
                    <th className="px-4 py-3">Product &amp; SKU</th>
                    <th className="px-4 py-3">Category / Sub</th>
                    <th className="px-4 py-3">Brand</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-muted">
                        No matching products found.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((p) => {
                      const { src: imgUrl, srcSet } = productImage(p);
                      const isPack =
                        srcSet ||
                        imgUrl.startsWith("/images/catalogue/") ||
                        imgUrl.startsWith("/uploads/");
                      return (
                        <tr key={p.id} className="transition-colors hover:bg-paper-3">
                          <td className="px-4 py-2.5">
                            <button
                              type="button"
                              onClick={() => openEditProduct(p)}
                              title="Click to edit product & image"
                              className={
                                isPack
                                  ? "product-stage product-stage--thumb h-12 w-12 rounded-lg p-1"
                                  : "flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-rule bg-paper-2"
                              }
                            >
                              <img
                                src={imgUrl}
                                srcSet={srcSet}
                                sizes="48px"
                                alt={p.name}
                                loading="lazy"
                                className={
                                  isPack
                                    ? "object-contain"
                                    : "h-full w-full object-cover"
                                }
                              />
                            </button>
                          </td>
                          <td className="px-4 py-3">
                            <Link
                              href={`/products/${p.slug}`}
                              target="_blank"
                              className="font-semibold text-ink hover:text-accent"
                            >
                              {p.name}
                            </Link>
                            <div className="font-mono text-[11.5px] font-semibold text-accent">
                              {p.sku}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-[12.5px]">
                            <div className="text-ink-2">
                              {data.categories.find((c) => c.slug === p.categorySlug)?.name ||
                                p.categorySlug}
                            </div>
                            {p.subCategory && (
                              <div className="text-[11.5px] text-muted">{p.subCategory}</div>
                            )}
                          </td>
                          <td className="px-4 py-3 text-[12.5px] text-ink-2">
                            {data.brands.find((b) => b.slug === p.brandSlug)?.name || p.brandSlug}
                          </td>
                          <td className="px-4 py-3 text-[12px]">
                            <span className={p.inStock ? "font-semibold text-success" : "text-muted"}>
                              {p.inStock ? "In stock" : "Pre-order"}
                            </span>
                            {p.featured && (
                              <span className="ml-2 text-accent">Featured</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex gap-1.5">
                              <Link
                                href={`/products/${p.slug}`}
                                target="_blank"
                                aria-label={`View ${p.name} on site`}
                                title={`View ${p.name} on site`}
                                className="rounded-lg border border-rule bg-paper p-2 text-ink-2 transition-colors hover:border-accent hover:text-accent"
                              >
                                <RiExternalLinkLine className="h-4 w-4" />
                              </Link>
                              <button
                                type="button"
                                aria-label={`Edit ${p.name}`}
                                title={`Edit ${p.name}`}
                                onClick={() => openEditProduct(p)}
                                className="rounded-lg border border-rule bg-paper p-2 text-ink transition-colors hover:border-accent hover:text-accent"
                              >
                                <RiPencilLine className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                aria-label={`Delete ${p.name}`}
                                title={`Delete ${p.name}`}
                                onClick={() => deleteProduct(p.id, p.name)}
                                className="rounded-lg border border-rule bg-paper p-2 text-danger transition-colors hover:bg-danger-bg"
                              >
                                <RiDeleteBinLine className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ENQUIRIES / RFQ INBOX */}
        {tab === "enquiries" && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-ink">Enquiries &amp; Ink Kitchen Requests</h1>
                <p className="mt-1 text-[14px] text-ink-2">
                  Track RFQ status and reply directly via email or WhatsApp.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["All", "New", "In Progress", "Quoted", "Closed"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setEnquiryFilter(st)}
                    className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                      enquiryFilter === st
                        ? "bg-primary text-primary-ink"
                        : "border border-rule bg-paper-2 text-ink-2 hover:text-ink"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {filteredEnquiries.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-rule-strong bg-paper-2 p-8 text-center text-[14px] text-muted">
                  No enquiries match this filter.
                </p>
              ) : (
                filteredEnquiries.map((e) => (
                  <div key={e.id} className="surface-card p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11.5px] font-semibold text-accent">
                            {e.type}
                          </span>
                          <h2 className="font-bold text-ink">{e.company}</h2>
                          <span className="text-[12.5px] text-muted">({e.name})</span>
                        </div>
                        <p className="mt-1 text-[12.5px] text-ink-2">
                          {e.email}, {e.phone}
                          {e.city ? `, ${e.city}` : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Status for ${e.company}`}
                          value={e.status}
                          onChange={(ev) =>
                            updateEnquiryStatus(e.id, ev.target.value as typeof e.status)
                          }
                          className={`${selectCls} !min-h-[34px] !py-1 text-[12.5px]`}
                        >
                          <option>New</option>
                          <option>In Progress</option>
                          <option>Quoted</option>
                          <option>Closed</option>
                        </select>
                        <button
                          type="button"
                          aria-label={`Delete enquiry from ${e.company}`}
                          onClick={() => deleteEnquiry(e.id, e.company)}
                          className="rounded-lg border border-rule bg-paper p-2 text-danger hover:bg-danger-bg"
                        >
                          <RiDeleteBinLine className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {e.productName && (
                      <p className="mt-3 rounded-lg border border-rule bg-paper px-3 py-2 font-mono text-[12px] text-ink">
                        Product: {e.productName} ({e.productSku})
                        {e.quantity ? `, Qty: ${e.quantity}` : ""}
                        {e.indicativeMrpShown ? `, Shown MRP: ${e.indicativeMrpShown}` : ""}
                      </p>
                    )}
                    {e.shadeRef && (
                      <p className="mt-3 inline-flex items-center gap-2 rounded-lg border border-rule bg-paper px-3 py-2 text-[12px] font-semibold text-ink">
                        {e.shadeHex && (
                          <span
                            className="h-4 w-4 rounded-full border border-rule-strong"
                            style={{ backgroundColor: e.shadeHex }}
                          />
                        )}
                        Shade: {e.shadeRef}, {e.finishType}, {e.substrate}
                      </p>
                    )}
                    <p className="mt-3 text-[13.5px] leading-relaxed text-ink-2">{e.message}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <a
                        href={`mailto:${e.email}?subject=Quotation%20from%20Paras%20Products`}
                        className="btn-secondary min-h-[36px] px-4 text-[12.5px]"
                      >
                        Reply by email
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          e.phone,
                          `Hello ${e.name}, following up from Paras Products regarding your enquiry.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp min-h-[36px] px-4 text-[12.5px]"
                      >
                        WhatsApp reply
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* BRANDS & CATEGORIES */}
        {tab === "brands" && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="surface-card p-6">
              <h2 className="text-lg font-bold text-ink">Authorised brand partners</h2>
              <div className="mt-4 space-y-2.5">
                {data.brands.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-rule bg-paper px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-bold text-ink">{b.name}</p>
                      <p className="truncate text-[12px] text-muted">
                        {b.origin}, {b.tagline}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        aria-label={`Edit ${b.name}`}
                        title={`Edit ${b.name}`}
                        onClick={() => {
                          setEditingBrandId(b.id);
                          setNewBrand({
                            name: b.name,
                            origin: b.origin,
                            tagline: b.tagline,
                            description: b.description,
                            monogram: b.monogram,
                            website: b.website ?? "",
                            accentColor: b.accentColor || "#0B1F3A",
                            specialties: (b.specialties ?? []).join(", "),
                          });
                        }}
                        className="rounded-lg p-1.5 text-ink-2 hover:bg-paper-2 hover:text-accent"
                      >
                        <RiPencilLine className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${b.name}`}
                        onClick={async () => {
                          if (!confirm(`Delete brand "${b.name}"?`)) return;
                          const res = await apiCall(`/api/admin/brands?id=${b.id}`, {
                            method: "DELETE",
                          });
                          if (res.ok) {
                            if (editingBrandId === b.id) setEditingBrandId(null);
                            await refreshAll();
                            notify("Brand removed.");
                          }
                        }}
                        className="rounded-lg p-1.5 text-danger hover:bg-danger-bg"
                      >
                        <RiDeleteBinLine className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const payload = {
                    ...(editingBrandId ? { id: editingBrandId } : {}),
                    ...newBrand,
                    website: newBrand.website.trim() || undefined,
                    specialties: newBrand.specialties
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  };
                  const res = await apiCall("/api/admin/brands", {
                    method: editingBrandId ? "PATCH" : "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                  });
                  if (res.ok) {
                    const wasEdit = Boolean(editingBrandId);
                    setEditingBrandId(null);
                    setNewBrand({
                      name: "",
                      origin: "India",
                      tagline: "",
                      description: "",
                      monogram: "",
                      website: "",
                      accentColor: "#0B1F3A",
                      specialties: "",
                    });
                    await refreshAll();
                    notify(wasEdit ? "Brand partner updated." : "Brand partner added.");
                  }
                }}
                className="mt-6 space-y-3 border-t border-rule pt-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold text-accent">
                    {editingBrandId ? "Edit brand partner" : "Add new brand partner"}
                  </p>
                  {editingBrandId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingBrandId(null);
                        setNewBrand({
                          name: "",
                          origin: "India",
                          tagline: "",
                          description: "",
                          monogram: "",
                          website: "",
                          accentColor: "#0B1F3A",
                          specialties: "",
                        });
                      }}
                      className="text-[12px] font-semibold text-muted hover:text-ink"
                    >
                      Cancel edit
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    required
                    placeholder="Brand name"
                    value={newBrand.name}
                    onChange={(e) => setNewBrand({ ...newBrand, name: e.target.value })}
                    className={inputCls}
                  />
                  <input
                    required
                    maxLength={3}
                    placeholder="Monogram (e.g. SK)"
                    value={newBrand.monogram}
                    onChange={(e) =>
                      setNewBrand({ ...newBrand, monogram: e.target.value.toUpperCase() })
                    }
                    className={inputCls}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    placeholder="Origin (e.g. India)"
                    value={newBrand.origin}
                    onChange={(e) => setNewBrand({ ...newBrand, origin: e.target.value })}
                    className={inputCls}
                  />
                  <input
                    type="url"
                    placeholder="Website URL (https://...)"
                    value={newBrand.website}
                    onChange={(e) => setNewBrand({ ...newBrand, website: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <input
                  required
                  placeholder="Tagline"
                  value={newBrand.tagline}
                  onChange={(e) => setNewBrand({ ...newBrand, tagline: e.target.value })}
                  className={inputCls}
                />
                <input
                  required
                  placeholder="Description"
                  value={newBrand.description}
                  onChange={(e) => setNewBrand({ ...newBrand, description: e.target.value })}
                  className={inputCls}
                />
                <input
                  placeholder="Specialties (comma separated)"
                  value={newBrand.specialties}
                  onChange={(e) => setNewBrand({ ...newBrand, specialties: e.target.value })}
                  className={inputCls}
                />
                <button type="submit" className="btn-primary min-h-[40px] px-5 text-[13px]">
                  {editingBrandId ? "Save brand" : "Add brand"}
                </button>
              </form>
            </div>

            <div className="surface-card p-6">
              <h2 className="text-lg font-bold text-ink">Product categories</h2>
              <div className="mt-4 space-y-2.5">
                {data.categories.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-rule bg-paper px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-bold text-ink">{c.name}</p>
                      <p className="truncate font-mono text-[11.5px] text-muted">{c.slug}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        aria-label={`Edit ${c.name}`}
                        title={`Edit ${c.name}`}
                        onClick={() => {
                          setEditingCatId(c.id);
                          setNewCat({
                            name: c.name,
                            shortDescription: c.shortDescription,
                            description: c.description,
                            image: divisionImage(c).src,
                          });
                        }}
                        className="rounded-lg p-1.5 text-ink-2 hover:bg-paper-2 hover:text-accent"
                      >
                        <RiPencilLine className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${c.name}`}
                        onClick={async () => {
                          if (!confirm(`Delete category "${c.name}"?`)) return;
                          const res = await apiCall(`/api/admin/categories?id=${c.id}`, {
                            method: "DELETE",
                          });
                          if (res.ok) {
                            if (editingCatId === c.id) setEditingCatId(null);
                            await refreshAll();
                            notify("Category removed.");
                          }
                        }}
                        className="rounded-lg p-1.5 text-danger hover:bg-danger-bg"
                      >
                        <RiDeleteBinLine className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const payload = {
                    ...(editingCatId ? { id: editingCatId } : {}),
                    ...newCat,
                  };
                  const res = await apiCall("/api/admin/categories", {
                    method: editingCatId ? "PATCH" : "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                  });
                  if (res.ok) {
                    const wasEdit = Boolean(editingCatId);
                    setEditingCatId(null);
                    setNewCat({
                      name: "",
                      shortDescription: "",
                      description: "",
                      image: "/images/cat-offset-inks.jpg",
                    });
                    await refreshAll();
                    notify(wasEdit ? "Category updated." : "Category added.");
                  }
                }}
                className="mt-6 space-y-3 border-t border-rule pt-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold text-accent">
                    {editingCatId ? "Edit category" : "Add new category"}
                  </p>
                  {editingCatId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(null);
                        setNewCat({
                          name: "",
                          shortDescription: "",
                          description: "",
                          image: "/images/cat-offset-inks.jpg",
                        });
                      }}
                      className="text-[12px] font-semibold text-muted hover:text-ink"
                    >
                      Cancel edit
                    </button>
                  )}
                </div>
                <input
                  required
                  placeholder="Category name"
                  value={newCat.name}
                  onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
                  className={inputCls}
                />
                {newCat.image && (
                  <img
                    src={safeImageSrc(newCat.image)}
                    alt="Category image preview"
                    className="aspect-[16/10] w-full max-w-xs rounded-xl object-cover"
                  />
                )}
                <input
                  aria-label="Category image path"
                  placeholder="Category image URL or path"
                  value={newCat.image}
                  onChange={(e) => setNewCat({ ...newCat, image: e.target.value })}
                  className={inputCls}
                />
                <input
                  required
                  placeholder="Short description"
                  value={newCat.shortDescription}
                  onChange={(e) =>
                    setNewCat({ ...newCat, shortDescription: e.target.value })
                  }
                  className={inputCls}
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Full description"
                  value={newCat.description}
                  onChange={(e) => setNewCat({ ...newCat, description: e.target.value })}
                  className={textareaCls}
                />
                <button type="submit" className="btn-primary min-h-[40px] px-5 text-[13px]">
                  {editingCatId ? "Save category" : "Add category"}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* DOCUMENTS */}
        {tab === "documents" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-ink">Catalogues, TDS &amp; MSDS</h1>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await apiCall("/api/admin/documents", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    ...newDoc,
                    categorySlug: newDoc.categorySlug || undefined,
                    fileUrl: newDoc.fileUrl.trim() || undefined,
                  }),
                });
                if (res.ok) {
                  setNewDoc({
                    title: "",
                    code: "",
                    type: "TDS",
                    categorySlug: "",
                    description: "",
                    fileUrl: "",
                    uploadedFileName: "",
                    fileSizeLabel: "Generated PDF",
                  });
                  await refreshAll();
                  notify("Document added.");
                }
              }}
              className="surface-card space-y-3 p-6"
            >
              <p className="text-[13px] font-semibold text-accent">Add or upload PDF document</p>
              <div className="grid gap-3 sm:grid-cols-4">
                <input
                  required
                  placeholder="Document title"
                  value={newDoc.title}
                  onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
                  className={`${inputCls} sm:col-span-2`}
                />
                <input
                  required
                  placeholder="Code (e.g. TDS-PP-901)"
                  value={newDoc.code}
                  onChange={(e) => setNewDoc({ ...newDoc, code: e.target.value })}
                  className={inputCls}
                />
                <select
                  value={newDoc.type}
                  onChange={(e) =>
                    setNewDoc({ ...newDoc, type: e.target.value as typeof newDoc.type })
                  }
                  className={selectCls}
                >
                  <option>Catalogue</option>
                  <option>TDS</option>
                  <option>MSDS</option>
                  <option>Brochure</option>
                  <option>Guide</option>
                </select>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  placeholder="Brief description"
                  value={newDoc.description}
                  onChange={(e) => setNewDoc({ ...newDoc, description: e.target.value })}
                  className={inputCls}
                />
                <select
                  value={newDoc.categorySlug}
                  onChange={(e) => setNewDoc({ ...newDoc, categorySlug: e.target.value })}
                  className={selectCls}
                >
                  <option value="">All categories / general</option>
                  {data.categories.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="url"
                placeholder="Optional external PDF URL (recommended on Vercel)"
                value={newDoc.fileUrl}
                onChange={(e) => setNewDoc({ ...newDoc, fileUrl: e.target.value })}
                className={inputCls}
              />
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-dashed border-rule-strong bg-paper px-4 py-2 text-[12.5px] font-semibold text-ink hover:border-accent">
                  <RiUploadCloud2Line className="h-4 w-4" />
                  {newDoc.uploadedFileName
                    ? `Uploaded: ${newDoc.uploadedFileName}`
                    : "Upload local PDF (optional)"}
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={async (ev) => {
                      const f = ev.target.files?.[0];
                      if (!f) return;
                      try {
                        const res = await uploadFile(f, "document");
                        setNewDoc({
                          ...newDoc,
                          uploadedFileName: res.fileName,
                          fileSizeLabel: res.fileSizeLabel,
                        });
                        notify("PDF uploaded.");
                      } catch (err) {
                        notify(err instanceof Error ? err.message : "PDF upload failed", "error");
                      }
                    }}
                  />
                </label>
                <button type="submit" className="btn-primary min-h-[40px] px-5 text-[13px]">
                  Save document
                </button>
              </div>
            </form>

            <div className="space-y-2.5">
              {data.documents.map((d) => (
                <div
                  key={d.id}
                  className="surface-card flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
                >
                  <div className="min-w-0">
                    <span className="mr-2 text-[12px] font-semibold text-accent">{d.type}</span>
                    <span className="text-[14px] font-bold text-ink">{d.title}</span>
                    <span className="ml-2 font-mono text-[12px] text-muted">
                      {d.code}, {d.fileSizeLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={`/api/documents/${d.id}/download`}
                      className="text-[12.5px] font-semibold text-accent hover:underline"
                    >
                      Download
                    </a>
                    <button
                      type="button"
                      aria-label={`Delete ${d.title}`}
                      onClick={async () => {
                        if (!confirm(`Delete document "${d.title}"?`)) return;
                        const res = await apiCall(`/api/admin/documents?id=${d.id}`, {
                          method: "DELETE",
                        });
                        if (res.ok) {
                          await refreshAll();
                          notify("Document removed.");
                        }
                      }}
                      className="rounded-lg p-1.5 text-danger hover:bg-danger-bg"
                    >
                      <RiDeleteBinLine className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EVENTS */}
        {tab === "events" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-ink">Industry Events &amp; Exhibitions</h1>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await apiCall("/api/admin/events", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(newEvent),
                });
                if (res.ok) {
                  setNewEvent({
                    title: "",
                    dateLabel: "",
                    startDate: "2027-02-01",
                    endDate: "2027-02-03",
                    venue: "",
                    city: "",
                    booth: "",
                    category: "Exhibition",
                    status: "Upcoming",
                    description: "",
                  });
                  await refreshAll();
                  notify("Event published.");
                }
              }}
              className="surface-card space-y-3 p-6"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  placeholder="Event title"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  className={inputCls}
                />
                <input
                  required
                  placeholder="Date label (e.g. 10–12 Apr 2027)"
                  value={newEvent.dateLabel}
                  onChange={(e) => setNewEvent({ ...newEvent, dateLabel: e.target.value })}
                  className={inputCls}
                />
                <label className="text-[12px] font-semibold text-muted">
                  Start date (ISO for schema)
                  <input
                    required
                    type="date"
                    value={newEvent.startDate}
                    onChange={(e) => setNewEvent({ ...newEvent, startDate: e.target.value })}
                    className={`${inputCls} mt-1`}
                  />
                </label>
                <label className="text-[12px] font-semibold text-muted">
                  End date
                  <input
                    required
                    type="date"
                    value={newEvent.endDate}
                    onChange={(e) => setNewEvent({ ...newEvent, endDate: e.target.value })}
                    className={`${inputCls} mt-1`}
                  />
                </label>
                <input
                  required
                  placeholder="Venue"
                  value={newEvent.venue}
                  onChange={(e) => setNewEvent({ ...newEvent, venue: e.target.value })}
                  className={inputCls}
                />
                <input
                  required
                  placeholder="City"
                  value={newEvent.city}
                  onChange={(e) => setNewEvent({ ...newEvent, city: e.target.value })}
                  className={inputCls}
                />
                <input
                  placeholder="Booth / hall (optional)"
                  value={newEvent.booth}
                  onChange={(e) => setNewEvent({ ...newEvent, booth: e.target.value })}
                  className={inputCls}
                />
                <select
                  value={newEvent.status}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, status: e.target.value as typeof newEvent.status })
                  }
                  className={selectCls}
                >
                  <option>Upcoming</option>
                  <option>Ongoing</option>
                  <option>Past</option>
                </select>
              </div>
              <textarea
                required
                rows={2}
                placeholder="Event description"
                value={newEvent.description}
                onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                className={textareaCls}
              />
              <button type="submit" className="btn-primary min-h-[40px] px-5 text-[13px]">
                Add event
              </button>
            </form>

            <div className="space-y-3">
              {data.events.map((ev) => (
                <div
                  key={ev.id}
                  className="surface-card flex items-center justify-between gap-3 px-5 py-4"
                >
                  <div className="min-w-0">
                    <p className="text-[14px] font-bold text-ink">{ev.title}</p>
                    <p className="text-[12.5px] text-muted">
                      {ev.dateLabel}, {ev.venue}, {ev.city} ({ev.status})
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Delete ${ev.title}`}
                    onClick={async () => {
                      if (!confirm(`Delete event "${ev.title}"?`)) return;
                      const res = await apiCall(`/api/admin/events?id=${ev.id}`, {
                        method: "DELETE",
                      });
                      if (res.ok) {
                        await refreshAll();
                        notify("Event removed.");
                      }
                    }}
                    className="shrink-0 rounded-lg p-1.5 text-danger hover:bg-danger-bg"
                  >
                    <RiDeleteBinLine className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS & INK MATCHING CENTRE CONTENT */}
        {tab === "settings" && (
          <form onSubmit={saveSettings} className="max-w-3xl space-y-6">
            <h1 className="text-2xl font-bold text-ink">Company &amp; Ink Matching Centre Settings</h1>

            <div className="surface-card space-y-4 p-6">
              <p className="text-[13px] font-semibold text-accent">Corporate, contact &amp; SEO details</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-[12.5px] font-semibold text-ink">
                  Company name
                  <input
                    value={settingsForm.companyName}
                    onChange={(e) => setSettingsForm({ ...settingsForm, companyName: e.target.value })}
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
                <label className="text-[12.5px] font-semibold text-ink">
                  Email
                  <input
                    type="email"
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
                <label className="text-[12.5px] font-semibold text-ink">
                  Phone display
                  <input
                    value={settingsForm.phoneDisplay}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phoneDisplay: e.target.value })}
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
                <label className="text-[12.5px] font-semibold text-ink">
                  Phone raw (tel:)
                  <input
                    value={settingsForm.phoneRaw}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phoneRaw: e.target.value })}
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
                <label className="text-[12.5px] font-semibold text-ink">
                  GSTIN
                  <input
                    value={settingsForm.gstNumber || ""}
                    onChange={(e) => setSettingsForm({ ...settingsForm, gstNumber: e.target.value })}
                    placeholder="23ACDPV6502B1Z2"
                    className={`${inputCls} mt-1 font-mono font-normal`}
                  />
                </label>
                <label className="text-[12.5px] font-semibold text-ink">
                  WhatsApp digits (e.g. 9175...)
                  <input
                    value={settingsForm.whatsappNumber}
                    onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                    className={`${inputCls} mt-1 font-normal`}
                  />
                  <span className="mt-1 block text-[11px] font-normal text-muted">
                    If set in Vercel env, NEXT_PUBLIC_WHATSAPP_NUMBER overrides this value.
                  </span>
                </label>
                <label className="text-[12.5px] font-semibold text-ink">
                  Founded year
                  <input
                    type="number"
                    min={1900}
                    max={2100}
                    value={settingsForm.foundedYear}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        foundedYear: Number(e.target.value) || settingsForm.foundedYear,
                      })
                    }
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
                <label className="text-[12.5px] font-semibold text-ink">
                  Experience label
                  <input
                    value={settingsForm.yearsExperienceLabel}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, yearsExperienceLabel: e.target.value })
                    }
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
                <label className="text-[12.5px] font-semibold text-ink">
                  Address line 1
                  <input
                    value={settingsForm.addressLine1}
                    onChange={(e) => setSettingsForm({ ...settingsForm, addressLine1: e.target.value })}
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
                <label className="text-[12.5px] font-semibold text-ink">
                  Address line 2
                  <input
                    value={settingsForm.addressLine2}
                    onChange={(e) => setSettingsForm({ ...settingsForm, addressLine2: e.target.value })}
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
                <label className="text-[12.5px] font-semibold text-ink">
                  City, state &amp; PIN
                  <input
                    value={settingsForm.cityStatePin}
                    onChange={(e) => setSettingsForm({ ...settingsForm, cityStatePin: e.target.value })}
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
                <label className="text-[12.5px] font-semibold text-ink">
                  Business hours
                  <input
                    value={settingsForm.businessHours}
                    onChange={(e) => setSettingsForm({ ...settingsForm, businessHours: e.target.value })}
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
              </div>
              <label className="block text-[12.5px] font-semibold text-ink">
                Tagline
                <input
                  value={settingsForm.tagline}
                  onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                  className={`${inputCls} mt-1 font-normal`}
                />
              </label>
              <label className="block text-[12.5px] font-semibold text-ink">
                GST / indicative MRP disclaimer
                <textarea
                  rows={2}
                  value={settingsForm.gstNote}
                  onChange={(e) => setSettingsForm({ ...settingsForm, gstNote: e.target.value })}
                  className={`${textareaCls} mt-1 font-normal`}
                />
              </label>
            </div>

            <div className="surface-card space-y-4 p-6">
              <p className="text-[13px] font-semibold text-accent">Paras Ink Matching Centre content</p>
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="text-[12.5px] font-semibold text-ink">
                  Turnaround
                  <input
                    value={settingsForm.inkKitchen.turnaroundLabel}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        inkKitchen: {
                          ...settingsForm.inkKitchen,
                          turnaroundLabel: e.target.value,
                        },
                      })
                    }
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
                <label className="text-[12.5px] font-semibold text-ink">
                  Delta E target
                  <input
                    value={settingsForm.inkKitchen.deltaETarget}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        inkKitchen: {
                          ...settingsForm.inkKitchen,
                          deltaETarget: e.target.value,
                        },
                      })
                    }
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
                <label className="text-[12.5px] font-semibold text-ink">
                  Min batch
                  <input
                    value={settingsForm.inkKitchen.minBatchLabel}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        inkKitchen: {
                          ...settingsForm.inkKitchen,
                          minBatchLabel: e.target.value,
                        },
                      })
                    }
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
              </div>
              <label className="block text-[12.5px] font-semibold text-ink">
                Headline
                <input
                  value={settingsForm.inkKitchen.headline}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      inkKitchen: { ...settingsForm.inkKitchen, headline: e.target.value },
                    })
                  }
                  className={`${inputCls} mt-1 font-normal`}
                />
              </label>
              <label className="block text-[12.5px] font-semibold text-ink">
                Subheadline
                <textarea
                  rows={2}
                  value={settingsForm.inkKitchen.subheadline}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      inkKitchen: { ...settingsForm.inkKitchen, subheadline: e.target.value },
                    })
                  }
                  className={`${textareaCls} mt-1 font-normal`}
                />
              </label>
              <label className="block text-[12.5px] font-semibold text-ink">
                Additional notice / intro text
                <textarea
                  rows={3}
                  value={settingsForm.inkKitchen.introNote}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      inkKitchen: { ...settingsForm.inkKitchen, introNote: e.target.value },
                    })
                  }
                  className={`${textareaCls} mt-1 font-normal`}
                />
              </label>
              <label className="block text-[12.5px] font-semibold text-ink">
                Extra Ink Matching Centre information block
                <textarea
                  rows={3}
                  value={settingsForm.inkKitchen.extraSections?.[0]?.content || ""}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      inkKitchen: {
                        ...settingsForm.inkKitchen,
                        extraSections: [
                          {
                            heading:
                              settingsForm.inkKitchen.extraSections?.[0]?.heading ||
                              "Additional Ink Kitchen Information",
                            content: e.target.value,
                          },
                        ],
                      },
                    })
                  }
                  className={`${textareaCls} mt-1 font-normal`}
                />
              </label>
            </div>

            <button type="submit" disabled={busy} className="btn-primary gap-2 px-6 text-[14px]">
              {busy ? (
                <RiLoader4Line className="h-4 w-4 animate-spin" />
              ) : (
                <RiSaveLine className="h-4 w-4" />
              )}
              Save changes
            </button>
          </form>
        )}

        {/* PRODUCT EDITOR MODAL */}
        {editingProduct && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={editingProduct.id ? "Edit product" : "Add new product"}
            className="fixed inset-0 z-[400] flex items-center justify-center bg-menu-backdrop p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setEditingProduct(null);
            }}
          >
            <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-rule-strong bg-paper-2">
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-rule bg-paper-3 px-6 py-4 text-ink">
                <h2 className="text-lg font-bold">
                  {editingProduct.id ? "Edit product" : "Add new product"}
                </h2>
                <button
                  type="button"
                  aria-label="Close product editor"
                  onClick={() => setEditingProduct(null)}
                  className="rounded-lg p-1.5 text-ink-2 hover:bg-paper hover:text-ink"
                >
                  <RiCloseLine className="h-5 w-5" />
                </button>
              </div>
              <form onSubmit={saveProduct} className="space-y-4 p-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-[12.5px] font-semibold text-ink">
                    Product name *
                    <input
                      required
                      value={editingProduct.name || ""}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, name: e.target.value })
                      }
                      className={`${inputCls} mt-1 font-normal`}
                    />
                  </label>
                  <label className="text-[12.5px] font-semibold text-ink">
                    SKU code *
                    <input
                      required
                      value={editingProduct.sku || ""}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, sku: e.target.value })
                      }
                      className={`${inputCls} mt-1 font-mono font-normal`}
                    />
                  </label>
                  <label className="text-[12.5px] font-semibold text-ink">
                    Category
                    <select
                      value={editingProduct.categorySlug}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, categorySlug: e.target.value })
                      }
                      className={`${selectCls} mt-1 font-normal`}
                    >
                      {data.categories.map((c) => (
                        <option key={c.id} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-[12.5px] font-semibold text-ink sm:col-span-2">
                    Sub-category (optional)
                    <input
                      list="subcategory-options"
                      placeholder="e.g. Conventional Inks, Inkjet Inks, UV Inks & Coatings"
                      value={editingProduct.subCategory || ""}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, subCategory: e.target.value })
                      }
                      className={`${inputCls} mt-1 font-normal`}
                    />
                    <datalist id="subcategory-options">
                      <option value="Conventional Inks" />
                      <option value="Inkjet Inks" />
                      <option value="Plastic Colorants" />
                      <option value="UV Inks & Coatings" />
                      <option value="Water-Based Flexo Inks" />
                      <option value="LED-UV Flexo Inks" />
                      <option value="Ink for Woven Bags" />
                      <option value="Toyo Chemicals" />
                      <option value="Organic Coatings Inks" />
                      <option value="Chemline Varnish" />
                      <option value="Offset Chemicals" />
                      <option value="Thermal Plates" />
                      <option value="Violet Plates" />
                      <option value="UV Plates" />
                      <option value="Korean Plates" />
                      <option value="Lamination" />
                      <option value="Mono Cartons" />
                      <option value="Litho Lamination (Fluting)" />
                      <option value="Dry / Semi-Dry / Wet Laminations" />
                      <option value="Hardener" />
                      <option value="Book Binding & Jelly Glues" />
                      <option value="Food Barrier Coatings" />
                      <option value="Industrial Tapes" />
                      <option value="Round Wire" />
                      <option value="Flat Wire" />
                      <option value="Spools & Reels" />
                      <option value="Spiral & Wire-O" />
                      <option value="Laser Printer Films" />
                      <option value="Backlit Films" />
                      <option value="Label Face Films" />
                      <option value="Inkjet Films" />
                      <option value="Poster Media" />
                      <option value="Banner Media" />
                      <option value="Specialty Canvas Media" />
                    </datalist>
                  </label>
                  <label className="text-[12.5px] font-semibold text-ink">
                    Brand partner
                    <select
                      value={editingProduct.brandSlug}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, brandSlug: e.target.value })
                      }
                      className={`${selectCls} mt-1 font-normal`}
                    >
                      {data.brands.map((b) => (
                        <option key={b.id} value={b.slug}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Product Image Preview, Media Picker & Upload */}
                <div className="rounded-xl border border-rule-strong bg-paper p-4">
                  <div className="grid items-center gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <div className="product-stage aspect-[4/3] w-full rounded-xl p-3">
                        <img
                          src={safeImageSrc(editingProduct.image)}
                          alt={editingProduct.name || "Product preview"}
                          className="object-contain"
                        />
                      </div>
                    </div>
                    <div className="space-y-3 sm:col-span-8">
                      <label className="block text-[12.5px] font-semibold text-ink">
                        Image URL / path
                        <input
                          value={editingProduct.image || ""}
                          onChange={(e) =>
                            setEditingProduct({ ...editingProduct, image: e.target.value })
                          }
                          required
                          placeholder="/images/studio/..."
                          className={`${inputCls} mt-1 font-mono text-[12px] font-normal`}
                        />
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={openMediaLibrary}
                          className="btn-secondary min-h-[36px] gap-1.5 px-3.5 text-[12.5px]"
                        >
                          <RiImageLine className="h-4 w-4" />
                          {mediaOpen ? "Refresh media library" : "Choose from media library"}
                        </button>
                        <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-dashed border-rule-strong bg-paper-2 px-3.5 text-[12.5px] font-semibold text-ink hover:border-accent">
                          <RiUploadCloud2Line className="h-4 w-4" />
                          Upload photo
                          <input
                            type="file"
                            accept=".jpg,.jpeg,.png,.webp"
                            className="hidden"
                            onChange={async (ev) => {
                              const f = ev.target.files?.[0];
                              if (!f) return;
                              try {
                                const res = await uploadFile(f, "image");
                                setEditingProduct({ ...editingProduct, image: res.url });
                                setMediaItems([]);
                                notify("Photo uploaded. Save the product to publish it.");
                              } catch (err) {
                                notify(
                                  err instanceof Error ? err.message : "Image upload failed",
                                  "error"
                                );
                              }
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  {mediaOpen && (
                    <div className="mt-4 border-t border-rule pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[12.5px] font-semibold text-accent">
                          Site media library ({filteredMedia.length})
                        </span>
                        <div className="flex items-center gap-2">
                          <input
                            type="search"
                            value={mediaQuery}
                            onChange={(e) => setMediaQuery(e.target.value)}
                            placeholder="Search photos or type Studio"
                            className={`${inputCls} !min-h-[34px] !py-1 text-[12px]`}
                          />
                          <button
                            type="button"
                            onClick={() => setMediaOpen(false)}
                            className="rounded-lg p-1.5 text-muted hover:bg-paper-2 hover:text-ink"
                            aria-label="Close media library"
                          >
                            <RiCloseLine className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      {mediaLoading ? (
                        <p className="py-6 text-center text-[12.5px] text-muted">Loading images…</p>
                      ) : (
                        <div className="mt-3 grid max-h-64 grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-5">
                          {filteredMedia.map((m) => {
                            const selected = editingProduct.image === m.url;
                            return (
                              <button
                                key={m.url}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => {
                                  setEditingProduct({ ...editingProduct, image: m.url });
                                  setMediaOpen(false);
                                }}
                                title={`${m.group}: ${m.name}`}
                                className={`overflow-hidden rounded-lg border p-1 text-left transition-colors ${
                                  selected
                                    ? "border-accent bg-paper-3"
                                    : "border-rule bg-logo-plate hover:border-rule-strong"
                                }`}
                              >
                                <div className="flex aspect-square items-center justify-center overflow-hidden rounded">
                                  <img
                                    src={m.group === "Studio" ? m.url.replace("/studio/", "/studio/small/") : m.url}
                                    alt={m.name}
                                    loading="lazy"
                                    className="h-full w-full object-contain"
                                  />
                                </div>
                                <span className="mt-1 block truncate text-[10px] text-ink-2">
                                  {m.group} · {m.name}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <label className="block text-[12.5px] font-semibold text-ink">
                  Short description *
                  <input
                    required
                    value={editingProduct.shortDescription || ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, shortDescription: e.target.value })
                    }
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
                <label className="block text-[12.5px] font-semibold text-ink">
                  Full description *
                  <textarea
                    required
                    rows={3}
                    value={editingProduct.description || ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, description: e.target.value })
                    }
                    className={`${textareaCls} mt-1 font-normal`}
                  />
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-[12.5px] font-semibold text-ink">
                    Lead time / availability
                    <input
                      value={editingProduct.leadTime || ""}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, leadTime: e.target.value })
                      }
                      className={`${inputCls} mt-1 font-normal`}
                    />
                  </label>
                  <label className="text-[12.5px] font-semibold text-ink">
                    URL slug (optional)
                    <input
                      value={editingProduct.slug || ""}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, slug: e.target.value })
                      }
                      placeholder="auto-generated-from-name"
                      className={`${inputCls} mt-1 font-mono text-[12px] font-normal`}
                    />
                  </label>
                </div>

                <label className="block text-[12.5px] font-semibold text-ink">
                  Technical specs (one per line: Label: Value)
                  <textarea
                    rows={4}
                    value={specsText}
                    onChange={(e) => setSpecsText(e.target.value)}
                    className={`${textareaCls} mt-1 font-mono text-[12px] font-normal`}
                  />
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-[12.5px] font-semibold text-ink">
                    Pack sizes (comma separated)
                    <input
                      value={packText}
                      onChange={(e) => setPackText(e.target.value)}
                      className={`${inputCls} mt-1 font-normal`}
                    />
                  </label>
                  <label className="text-[12.5px] font-semibold text-ink">
                    Substrates (comma separated)
                    <input
                      value={substratesText}
                      onChange={(e) => setSubstratesText(e.target.value)}
                      className={`${inputCls} mt-1 font-normal`}
                    />
                  </label>
                </div>
                <label className="block text-[12.5px] font-semibold text-ink">
                  Applications (comma separated)
                  <input
                    value={appsText}
                    onChange={(e) => setAppsText(e.target.value)}
                    className={`${inputCls} mt-1 font-normal`}
                  />
                </label>
                <label className="block text-[12.5px] font-semibold text-ink">
                  Features (one per line)
                  <textarea
                    rows={3}
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                    className={`${textareaCls} mt-1 font-normal`}
                  />
                </label>

                {/* SEO Overrides */}
                <div className="space-y-3 rounded-xl border border-rule bg-paper p-4">
                  <p className="text-[12.5px] font-semibold text-accent">SEO metadata (optional)</p>
                  <input
                    placeholder="SEO title (defaults to Product Name + SKU)"
                    value={editingProduct.seoTitle || ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, seoTitle: e.target.value })
                    }
                    className={inputCls}
                  />
                  <textarea
                    rows={2}
                    placeholder="SEO meta description (defaults to short description)"
                    value={editingProduct.seoDescription || ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, seoDescription: e.target.value })
                    }
                    className={textareaCls}
                  />
                </div>

                <div className="flex flex-wrap gap-5 text-[13px] font-semibold text-ink">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={editingProduct.featured ?? false}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, featured: e.target.checked })
                      }
                    />
                    Featured
                  </label>
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={editingProduct.inStock ?? true}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, inStock: e.target.checked })
                      }
                    />
                    In stock
                  </label>
                </div>

                <div className="flex justify-end gap-3 border-t border-rule pt-4">
                  <button
                    type="button"
                    onClick={() => setEditingProduct(null)}
                    className="btn-secondary px-5 text-[13.5px]"
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={busy} className="btn-primary gap-2 px-6 text-[13.5px]">
                    {busy ? (
                      <>
                        <RiLoader4Line className="h-4 w-4 animate-spin" />
                        Saving…
                      </>
                    ) : (
                      "Save product"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
