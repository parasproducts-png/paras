"use client";

import { ThemeToggle } from "@/components/Theme";
import { useState } from "react";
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
} from "@remixicon/react";
import { BrandMark } from "./BrandMark";
import { buildWhatsAppUrl, formatINR } from "@/lib/utils";
import type { Database, Product } from "@/lib/types";

type Tab = "overview" | "products" | "enquiries" | "brands" | "documents" | "events" | "settings";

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
  const [toast, setToast] = useState<string>("");
  const [busy, setBusy] = useState(false);

  // Product Editor state
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [specsText, setSpecsText] = useState("");
  const [packText, setPackText] = useState("");
  const [substratesText, setSubstratesText] = useState("");
  const [appsText, setAppsText] = useState("");
  const [featuresText, setFeaturesText] = useState("");

  // Quick add states
  const [newCat, setNewCat] = useState({ name: "", shortDescription: "", description: "", image: "/images/cat-offset-inks.jpg" });
  const [newBrand, setNewBrand] = useState({ name: "", origin: "India", tagline: "", description: "", monogram: "", accentColor: "#0B1F3A", specialties: "" });
  const [newDoc, setNewDoc] = useState({ title: "", code: "", type: "TDS" as "Catalogue" | "TDS" | "MSDS" | "Brochure" | "Guide", description: "", productId: "", uploadedFileName: "", fileSizeLabel: "Generated PDF" });
  const [newEvent, setNewEvent] = useState({ title: "", dateLabel: "", startDate: "2027-02-01", endDate: "2027-02-03", venue: "", city: "", booth: "", category: "Exhibition", description: "" });
  const [settingsForm, setSettingsForm] = useState(initialData.settings);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const refreshAll = async () => {
    const res = await fetch("/api/admin/overview");
    if (res.status === 401) {
      router.replace("/admin/login");
      return;
    }
    const json = await res.json();
    if (json.data) {
      setData(json.data);
      setSettingsForm(json.data.settings);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };

  const openNewProduct = () => {
    setEditingProduct({
      name: "",
      sku: "",
      categorySlug: data.categories[0]?.slug || "",
      brandSlug: data.brands[0]?.slug || "",
      shortDescription: "",
      description: "",
      image: "/images/cat-offset-inks.jpg",
      indicativeMrp: 0,
      mrpUnit: "per kg",
      showMrp: true,
      mrpNote: "Rough estimate (excl. GST). Final pricing confirmed via quotation.",
      leadTime: "Ready Stock — 24–48 hrs",
      featured: false,
      inStock: true,
      seoTitle: "",
      seoDescription: "",
    });
    setSpecsText("Ink Type: Sheetfed Offset\nGloss: 70 GU");
    setPackText("1 kg Can, 2.5 kg Can");
    setSubstratesText("Coated Art Paper, FBB Board");
    setAppsText("Commercial Printing, Cartons");
    setFeaturesText("High pigment strength\nFast setting");
  };

  const openEditProduct = (p: Product) => {
    setEditingProduct({ ...p });
    setSpecsText(p.specs.map((s) => `${s.label}: ${s.value}`).join("\n"));
    setPackText(p.packSizes.join(", "));
    setSubstratesText(p.substrates.join(", "));
    setAppsText(p.applications.join(", "));
    setFeaturesText(p.features.join("\n"));
  };

  const uploadFile = async (file: File, kind: "image" | "document") => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("kind", kind);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const json = await res.json();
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

      const payload = {
        ...editingProduct,
        indicativeMrp:
          editingProduct.showMrp && editingProduct.indicativeMrp !== null && editingProduct.indicativeMrp !== undefined
            ? Number(editingProduct.indicativeMrp)
            : null,
        packSizes: packText.split(",").map((s) => s.trim()).filter(Boolean),
        substrates: substratesText.split(",").map((s) => s.trim()).filter(Boolean),
        applications: appsText.split(",").map((s) => s.trim()).filter(Boolean),
        features: featuresText.split("\n").map((s) => s.trim()).filter(Boolean),
        specs,
      };

      const isEdit = Boolean(editingProduct.id);
      const res = await fetch(
        isEdit ? `/api/admin/products/${editingProduct.id}` : "/api/admin/products",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const json = await res.json();
      if (!res.ok) {
        notify(`Error: ${json.error || "Could not save product"}`);
      } else {
        setEditingProduct(null);
        await refreshAll();
        notify(isEdit ? "Product updated!" : "Product added to catalogue!");
      }
    } finally {
      setBusy(false);
    }
  };

  const deleteProduct = async (id: string) => {
    if (!confirm("Delete this product permanently?")) return;
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    await refreshAll();
    notify("Product deleted.");
  };

  const updateEnquiryStatus = async (id: string, status: "New" | "In Progress" | "Quoted" | "Closed") => {
    await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await refreshAll();
    notify("Enquiry status updated.");
  };

  const deleteEnquiry = async (id: string) => {
    await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    await refreshAll();
    notify("Enquiry removed.");
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settingsForm),
      });
      if (res.ok) {
        await refreshAll();
        notify("Company & Ink Kitchen settings saved!");
      }
    } finally {
      setBusy(false);
    }
  };

  const navItems: { id: Tab; label: string; icon: typeof RiDashboardLine; badge?: number }[] = [
    { id: "overview", label: "Overview", icon: RiDashboardLine },
    { id: "products", label: "Products & MRP", icon: RiBox3Line, badge: data.products.length },
    { id: "enquiries", label: "Enquiries / RFQs", icon: RiInboxLine, badge: data.enquiries.filter((e) => e.status === "New").length },
    { id: "brands", label: "Brands & Categories", icon: RiAwardLine },
    { id: "documents", label: "Catalogues & TDS", icon: RiFileTextLine },
    { id: "events", label: "Events", icon: RiCalendarLine },
    { id: "settings", label: "Site & Ink Kitchen", icon: RiSettings3Line },
  ];

  return (
    <div className="min-h-screen bg-paper text-ink lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="flex flex-col border-r border-rule bg-paper-2 text-ink-2 lg:min-h-screen">
        <div className="border-b border-rule p-5">
          <div className="flex items-center justify-between"><BrandMark /><ThemeToggle /></div>
          <p className="mt-3 truncate rounded-lg bg-paper px-2.5 py-1.5 font-mono text-[11px] text-accent">
            {adminEmail}
          </p>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[14px] font-semibold transition-colors ${
                tab === item.id
                  ? "bg-paper-3 text-ink"
                  : "text-ink-2 hover:bg-paper hover:text-ink"
              }`}
            >
              <span className="inline-flex items-center gap-2.5">
                <item.icon className="h-4 w-4" />
                {item.label}
              </span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="font-mono text-[12px] tabular-nums text-accent">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="space-y-2 border-t border-rule p-4">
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
            className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full bg-danger-bg px-4 text-[13px] font-semibold text-danger"
          >
            <RiLogoutBoxRLine className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>
      </aside>

      <main className="p-5 sm:p-8">
        {toast && (
          <div className="fixed right-6 top-6 z-[500] rounded-xl border border-rule-strong bg-paper-3 px-5 py-3 text-[14px] font-semibold text-ink">
            {toast}
          </div>
        )}

        {tab === "overview" && (
          <div>
            <h1 className="text-2xl font-bold text-ink">Dashboard overview</h1>
            <p className="mt-1 text-[14px] text-ink-2">
              Manage catalogue items, indicative MRPs, Ink Kitchen content, technical PDFs, and enquiries.
            </p>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Total products", val: data.products.length, action: () => setTab("products") },
                { label: "New enquiries", val: data.enquiries.filter((e) => e.status === "New").length, action: () => setTab("enquiries") },
                { label: "Brand partners", val: data.brands.length, action: () => setTab("brands") },
                { label: "Technical PDFs", val: data.documents.length, action: () => setTab("documents") },
              ].map((k) => (
                <button
                  key={k.label}
                  type="button"
                  onClick={k.action}
                  className="surface-card surface-card-interactive p-6 text-left"
                >
                  <p className="text-[13px] text-muted">{k.label}</p>
                  <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-ink">{k.val}</p>
                </button>
              ))}
            </div>

            <div className="surface-card mt-8 p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-ink">Latest enquiries</h2>
                <button type="button" onClick={() => setTab("enquiries")} className="link-glide text-[13px] font-semibold text-accent">
                  Manage all
                </button>
              </div>
              <div className="mt-4 divide-y divide-rule">
                {data.enquiries.slice(0, 5).map((e) => (
                  <div key={e.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-[14px]">
                    <div>
                      <span className="font-semibold text-ink">{e.company}</span>
                      <span className="ml-2 text-[13px] text-muted">{e.name}, {e.type}</span>
                      <p className="text-[13px] text-ink-2">{e.productName || e.shadeRef || e.message.slice(0, 70)}</p>
                    </div>
                    <span className="text-[13px] font-semibold text-accent">
                      {e.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS & INDICATIVE MRP */}
        {tab === "products" && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold text-ink">Products &amp; Indicative MRPs</h1>
                <p className="mt-1 text-sm text-ink-2">Add or edit SKUs, indicative MRP estimates, specs, and photos.</p>
              </div>
              <button
                type="button"
                onClick={openNewProduct}
                className="btn-primary px-4 py-2 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
              >
                <RiAddLine className="h-4 w-4" />
                Add Product
              </button>
            </div>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-rule bg-paper-2 shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-rule bg-paper-2 text-[13px] font-semibold text-ink">
                  <tr>
                    <th className="px-4 py-3">SKU</th>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Brand</th>
                    <th className="px-4 py-3">Est. MRP</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {data.products.map((p) => (
                    <tr key={p.id} className="hover:bg-paper-3">
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-ink">{p.sku}</td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-ink">{p.name}</div>
                        <div className="text-xs text-muted">{p.categorySlug}</div>
                      </td>
                      <td className="px-4 py-3 text-xs text-ink-2">
                        {data.brands.find((b) => b.slug === p.brandSlug)?.name || p.brandSlug}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs font-semibold">
                        {p.showMrp && p.indicativeMrp !== null
                          ? `${formatINR(p.indicativeMrp)} ${p.mrpUnit}`
                          : "Price on Request"}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditProduct(p)}
                            className="rounded-lg border border-rule p-1.5 text-ink hover:border-accent"
                          >
                            <RiPencilLine className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProduct(p.id)}
                            className="rounded-lg border border-danger/40 p-1.5 text-danger hover:bg-danger-bg"
                          >
                            <RiDeleteBinLine className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ENQUIRIES / RFQ INBOX */}
        {tab === "enquiries" && (
          <div>
            <h1 className="text-2xl font-extrabold text-ink">Enquiries &amp; Ink Kitchen Requests</h1>
            <div className="mt-6 space-y-4">
              {data.enquiries.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-rule-strong bg-paper-2 p-8 text-center text-sm text-muted">
                  No enquiries yet.
                </p>
              ) : (
                data.enquiries.map((e) => (
                  <div key={e.id} className="rounded-2xl border border-rule bg-paper-2 p-5 shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[12px] font-semibold text-accent">
                            {e.type}
                          </span>
                          <h2 className="font-bold text-ink">{e.company}</h2>
                          <span className="text-xs text-muted">({e.name})</span>
                        </div>
                        <p className="mt-1 text-xs text-ink-2">
                          {e.email} · {e.phone} {e.city ? `· ${e.city}` : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={e.status}
                          onChange={(ev) =>
                            updateEnquiryStatus(e.id, ev.target.value as typeof e.status)
                          }
                          className="rounded-lg border border-rule px-2.5 py-1.5 text-xs font-semibold"
                        >
                          <option>New</option>
                          <option>In Progress</option>
                          <option>Quoted</option>
                          <option>Closed</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => deleteEnquiry(e.id)}
                          className="rounded-lg border border-danger/40 p-1.5 text-danger hover:bg-danger-bg"
                        >
                          <RiDeleteBinLine className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {e.productName && (
                      <p className="mt-3 rounded-lg bg-paper px-3 py-2 font-mono text-xs text-ink">
                        Product: {e.productName} ({e.productSku}) {e.quantity ? `· Qty: ${e.quantity}` : ""}{" "}
                        {e.indicativeMrpShown ? `· Shown MRP: ${e.indicativeMrpShown}` : ""}
                      </p>
                    )}
                    {e.shadeRef && (
                      <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-paper px-3 py-2 text-xs font-semibold text-ink">
                        {e.shadeHex && (
                          <span className="h-4 w-4 rounded-full border border-black/15" style={{ backgroundColor: e.shadeHex }} />
                        )}
                        Shade: {e.shadeRef} · {e.finishType} · {e.substrate}
                      </p>
                    )}
                    <p className="mt-3 text-sm text-ink-2">{e.message}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={`mailto:${e.email}?subject=Quotation%20from%20Paras%20Products`}
                        className="rounded-lg border border-rule px-3 py-1.5 text-xs font-semibold text-ink hover:bg-paper-3"
                      >
                        Reply by Email
                      </a>
                      <a
                        href={buildWhatsAppUrl(e.phone, `Hello ${e.name}, following up from Paras Products regarding your enquiry.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-success-bg px-3 py-1.5 text-xs font-semibold text-success"
                      >
                        WhatsApp Reply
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
            <div className="rounded-2xl border border-rule bg-paper-2 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-ink">Authorised Brand Partners</h2>
              <div className="mt-4 space-y-2.5">
                {data.brands.map((b) => (
                  <div key={b.id} className="flex items-center justify-between rounded-xl border border-rule bg-paper-3 px-4 py-3">
                    <div>
                      <p className="text-sm font-bold text-ink">{b.name}</p>
                      <p className="text-xs text-muted">{b.origin} · {b.tagline}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(`/api/admin/brands?id=${b.id}`, { method: "DELETE" });
                        await refreshAll();
                      }}
                      className="text-danger hover:opacity-80"
                    >
                      <RiDeleteBinLine className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await fetch("/api/admin/brands", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      ...newBrand,
                      specialties: newBrand.specialties.split(",").map((s) => s.trim()).filter(Boolean),
                    }),
                  });
                  setNewBrand({ name: "", origin: "India", tagline: "", description: "", monogram: "", accentColor: "#0B1F3A", specialties: "" });
                  await refreshAll();
                  notify("Brand partner added!");
                }}
                className="mt-6 space-y-3 border-t border-rule pt-5"
              >
                <p className="text-[13px] font-semibold text-accent">Add new brand partner</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <input required placeholder="Brand Name" value={newBrand.name} onChange={(e) => setNewBrand({ ...newBrand, name: e.target.value })} className="rounded-lg border border-rule px-3 py-2 text-xs" />
                  <input required maxLength={3} placeholder="Monogram (e.g. SK)" value={newBrand.monogram} onChange={(e) => setNewBrand({ ...newBrand, monogram: e.target.value.toUpperCase() })} className="rounded-lg border border-rule px-3 py-2 text-xs" />
                </div>
                <input required placeholder="Tagline" value={newBrand.tagline} onChange={(e) => setNewBrand({ ...newBrand, tagline: e.target.value })} className="w-full rounded-lg border border-rule px-3 py-2 text-xs" />
                <input required placeholder="Description" value={newBrand.description} onChange={(e) => setNewBrand({ ...newBrand, description: e.target.value })} className="w-full rounded-lg border border-rule px-3 py-2 text-xs" />
                <input placeholder="Specialties (comma separated)" value={newBrand.specialties} onChange={(e) => setNewBrand({ ...newBrand, specialties: e.target.value })} className="w-full rounded-lg border border-rule px-3 py-2 text-xs" />
                <button type="submit" className="btn-primary px-4 py-2 rounded-lg px-4 py-2 text-xs font-bold">Add Brand</button>
              </form>
            </div>

            <div className="rounded-2xl border border-rule bg-paper-2 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-ink">Product Categories</h2>
              <div className="mt-4 space-y-2.5">
                {data.categories.map((c) => (
                  <div key={c.id} className="flex items-center justify-between rounded-xl border border-rule bg-paper-3 px-4 py-3">
                    <div>
                      <p className="text-sm font-bold text-ink">{c.name}</p>
                      <p className="text-xs text-muted">{c.slug}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(`/api/admin/categories?id=${c.id}`, { method: "DELETE" });
                        await refreshAll();
                      }}
                      className="text-danger hover:opacity-80"
                    >
                      <RiDeleteBinLine className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await fetch("/api/admin/categories", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(newCat),
                  });
                  setNewCat({ name: "", shortDescription: "", description: "", image: "/images/cat-offset-inks.jpg" });
                  await refreshAll();
                  notify("Category added!");
                }}
                className="mt-6 space-y-3 border-t border-rule pt-5"
              >
                <p className="text-[13px] font-semibold text-accent">Add new category</p>
                <input required placeholder="Category Name" value={newCat.name} onChange={(e) => setNewCat({ ...newCat, name: e.target.value })} className="w-full rounded-lg border border-rule px-3 py-2 text-xs" />
                <input required placeholder="Short Description" value={newCat.shortDescription} onChange={(e) => setNewCat({ ...newCat, shortDescription: e.target.value })} className="w-full rounded-lg border border-rule px-3 py-2 text-xs" />
                <textarea required rows={2} placeholder="Full Description" value={newCat.description} onChange={(e) => setNewCat({ ...newCat, description: e.target.value })} className="w-full rounded-lg border border-rule px-3 py-2 text-xs" />
                <button type="submit" className="btn-primary px-4 py-2 rounded-lg px-4 py-2 text-xs font-bold">Add Category</button>
              </form>
            </div>
          </div>
        )}

        {/* DOCUMENTS */}
        {tab === "documents" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-extrabold text-ink">Catalogues, TDS &amp; MSDS</h1>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await fetch("/api/admin/documents", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(newDoc),
                });
                setNewDoc({ title: "", code: "", type: "TDS", description: "", productId: "", uploadedFileName: "", fileSizeLabel: "Generated PDF" });
                await refreshAll();
                notify("Document added!");
              }}
              className="rounded-2xl border border-rule bg-paper-2 p-6 shadow-sm space-y-3"
            >
              <p className="text-[13px] font-semibold text-accent">Add or upload PDF document</p>
              <div className="grid gap-3 sm:grid-cols-3">
                <input required placeholder="Document Title" value={newDoc.title} onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })} className="rounded-lg border border-rule px-3 py-2 text-xs" />
                <input required placeholder="Doc Code (e.g. TDS-PP-901)" value={newDoc.code} onChange={(e) => setNewDoc({ ...newDoc, code: e.target.value })} className="rounded-lg border border-rule px-3 py-2 text-xs" />
                <select value={newDoc.type} onChange={(e) => setNewDoc({ ...newDoc, type: e.target.value as typeof newDoc.type })} className="rounded-lg border border-rule px-3 py-2 text-xs">
                  <option>Catalogue</option><option>TDS</option><option>MSDS</option><option>Brochure</option><option>Guide</option>
                </select>
              </div>
              <input required placeholder="Brief description" value={newDoc.description} onChange={(e) => setNewDoc({ ...newDoc, description: e.target.value })} className="w-full rounded-lg border border-rule px-3 py-2 text-xs" />
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-rule-strong bg-paper-3 px-3.5 py-2 text-xs font-semibold text-ink">
                  <RiUploadCloud2Line className="h-3.5 w-3.5" />
                  {newDoc.uploadedFileName ? `Uploaded: ${newDoc.uploadedFileName}` : "Upload PDF (optional)"}
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={async (ev) => {
                      const f = ev.target.files?.[0];
                      if (!f) return;
                      try {
                        const res = await uploadFile(f, "document");
                        setNewDoc({ ...newDoc, uploadedFileName: res.fileName, fileSizeLabel: res.fileSizeLabel });
                        notify("PDF uploaded!");
                      } catch {
                        notify("PDF upload failed");
                      }
                    }}
                  />
                </label>
                <button type="submit" className="btn-primary px-4 py-2 rounded-lg px-4 py-2 text-xs font-bold">Save Document</button>
              </div>
            </form>

            <div className="space-y-2.5">
              {data.documents.map((d) => (
                <div key={d.id} className="flex items-center justify-between rounded-xl border border-rule bg-paper-2 px-5 py-3.5">
                  <div>
                    <span className="mr-2 text-[12px] font-semibold text-accent">{d.type}</span>
                    <span className="font-bold text-ink text-sm">{d.title}</span>
                    <span className="ml-2 font-mono text-xs text-muted">{d.code} · {d.fileSizeLabel}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <a href={`/api/documents/${d.id}/download`} className="text-xs font-bold text-accent hover:underline">Download</a>
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch(`/api/admin/documents?id=${d.id}`, { method: "DELETE" });
                        await refreshAll();
                      }}
                      className="text-danger"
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
            <h1 className="text-2xl font-extrabold text-ink">Industry Events &amp; Exhibitions</h1>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await fetch("/api/admin/events", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(newEvent),
                });
                setNewEvent({ title: "", dateLabel: "", startDate: "2027-02-01", endDate: "2027-02-03", venue: "", city: "", booth: "", category: "Exhibition", description: "" });
                await refreshAll();
                notify("Event published!");
              }}
              className="rounded-2xl border border-rule bg-paper-2 p-6 shadow-sm space-y-3"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <input required placeholder="Event Title" value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} className="rounded-lg border border-rule px-3 py-2 text-xs" />
                <input required placeholder="Date Label (e.g. 10–12 Apr 2027)" value={newEvent.dateLabel} onChange={(e) => setNewEvent({ ...newEvent, dateLabel: e.target.value })} className="rounded-lg border border-rule px-3 py-2 text-xs" />
                <input required placeholder="Venue" value={newEvent.venue} onChange={(e) => setNewEvent({ ...newEvent, venue: e.target.value })} className="rounded-lg border border-rule px-3 py-2 text-xs" />
                <input required placeholder="City" value={newEvent.city} onChange={(e) => setNewEvent({ ...newEvent, city: e.target.value })} className="rounded-lg border border-rule px-3 py-2 text-xs" />
              </div>
              <textarea required rows={2} placeholder="Event Description" value={newEvent.description} onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })} className="w-full rounded-lg border border-rule px-3 py-2 text-xs" />
              <button type="submit" className="btn-primary px-4 py-2 rounded-lg px-4 py-2 text-xs font-bold">Add Event</button>
            </form>
            <div className="space-y-3">
              {data.events.map((ev) => (
                <div key={ev.id} className="flex items-center justify-between rounded-xl border border-rule bg-paper-2 px-5 py-4">
                  <div>
                    <p className="text-sm font-bold text-ink">{ev.title}</p>
                    <p className="text-xs text-muted">{ev.dateLabel} · {ev.venue}, {ev.city}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await fetch(`/api/admin/events?id=${ev.id}`, { method: "DELETE" });
                      await refreshAll();
                    }}
                    className="text-danger"
                  >
                    <RiDeleteBinLine className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS & INK KITCHEN CONTENT */}
        {tab === "settings" && (
          <form onSubmit={saveSettings} className="max-w-3xl space-y-6">
            <h1 className="text-2xl font-extrabold text-ink">Company &amp; Ink Kitchen Settings</h1>
            <div className="space-y-4 rounded-2xl border border-rule bg-paper-2 p-6 shadow-sm">
              <p className="text-[13px] font-semibold text-accent">Corporate and contact details</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold text-ink">Email<input value={settingsForm.email} onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal" /></label>
                <label className="text-xs font-semibold text-ink">Phone Display<input value={settingsForm.phoneDisplay} onChange={(e) => setSettingsForm({ ...settingsForm, phoneDisplay: e.target.value })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal" /></label>
                <label className="text-xs font-semibold text-ink">WhatsApp Digits (e.g. 9198...)<input value={settingsForm.whatsappNumber} onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal" /></label>
                <label className="text-xs font-semibold text-ink">Experience Label<input value={settingsForm.yearsExperienceLabel} onChange={(e) => setSettingsForm({ ...settingsForm, yearsExperienceLabel: e.target.value })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal" /></label>
              </div>
              <label className="block text-xs font-semibold text-ink">GST / Indicative MRP Disclaimer<textarea rows={2} value={settingsForm.gstNote} onChange={(e) => setSettingsForm({ ...settingsForm, gstNote: e.target.value })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal" /></label>
            </div>

            <div className="space-y-4 rounded-2xl border border-rule-strong bg-paper-2 p-6 shadow-sm">
              <p className="text-[13px] font-semibold text-accent">Ink Kitchen sub-section content</p>
              <label className="block text-xs font-semibold text-ink">Headline<input value={settingsForm.inkKitchen.headline} onChange={(e) => setSettingsForm({ ...settingsForm, inkKitchen: { ...settingsForm.inkKitchen, headline: e.target.value } })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal" /></label>
              <label className="block text-xs font-semibold text-ink">Subheadline<textarea rows={2} value={settingsForm.inkKitchen.subheadline} onChange={(e) => setSettingsForm({ ...settingsForm, inkKitchen: { ...settingsForm.inkKitchen, subheadline: e.target.value } })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal" /></label>
              <label className="block text-xs font-semibold text-ink">Additional Notice / Intro Text<textarea rows={3} value={settingsForm.inkKitchen.introNote} onChange={(e) => setSettingsForm({ ...settingsForm, inkKitchen: { ...settingsForm.inkKitchen, introNote: e.target.value } })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal" /></label>
              <label className="block text-xs font-semibold text-ink">
                Extra Ink Kitchen Information Block
                <textarea
                  rows={4}
                  value={settingsForm.inkKitchen.extraSections?.[0]?.content || ""}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      inkKitchen: {
                        ...settingsForm.inkKitchen,
                        extraSections: [
                          {
                            heading: settingsForm.inkKitchen.extraSections?.[0]?.heading || "Additional Ink Kitchen Information",
                            content: e.target.value,
                          },
                        ],
                      },
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal"
                />
              </label>
            </div>

            <button type="submit" disabled={busy} className="btn-primary px-4 py-2 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold">
              {busy ? <RiLoader4Line className="h-4 w-4 animate-spin" /> : <RiSaveLine className="h-4 w-4" />}
              Save Changes
            </button>
          </form>
        )}

        {/* PRODUCT EDITOR MODAL */}
        {editingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-scrim p-4 backdrop-blur-sm">
            <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-paper-2 shadow-2xl">
              <div className="flex items-center justify-between bg-paper-3 px-6 py-4 text-ink border-b border-rule">
                <h2 className="text-lg font-bold">{editingProduct.id ? "Edit Product" : "Add New Product"}</h2>
                <button type="button" onClick={() => setEditingProduct(null)}><RiCloseLine className="h-5 w-5" /></button>
              </div>
              <form onSubmit={saveProduct} className="space-y-4 p-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-xs font-semibold">Product Name *<input required value={editingProduct.name || ""} onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal" /></label>
                  <label className="text-xs font-semibold">SKU Code *<input required value={editingProduct.sku || ""} onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal" /></label>
                  <label className="text-xs font-semibold">Category
                    <select value={editingProduct.categorySlug} onChange={(e) => setEditingProduct({ ...editingProduct, categorySlug: e.target.value })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal">
                      {data.categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
                    </select>
                  </label>
                  <label className="text-xs font-semibold">Brand Partner
                    <select value={editingProduct.brandSlug} onChange={(e) => setEditingProduct({ ...editingProduct, brandSlug: e.target.value })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal">
                      {data.brands.map((b) => <option key={b.id} value={b.slug}>{b.name}</option>)}
                    </select>
                  </label>
                </div>

                {/* Indicative MRP Editor */}
                <div className="rounded-xl border border-rule-strong bg-paper-3 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-accent">Indicative MRP (rough estimate)</span>
                    <label className="inline-flex items-center gap-2 text-xs font-semibold">
                      <input type="checkbox" checked={editingProduct.showMrp ?? true} onChange={(e) => setEditingProduct({ ...editingProduct, showMrp: e.target.checked })} />
                      Show MRP on site
                    </label>
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <input type="number" min={0} placeholder="Amount in INR" value={editingProduct.indicativeMrp ?? ""} onChange={(e) => setEditingProduct({ ...editingProduct, indicativeMrp: e.target.value === "" ? null : Number(e.target.value) })} className="rounded-lg border border-rule bg-paper-2 px-3 py-2 text-sm" />
                    <input placeholder="Unit (e.g. per kg)" value={editingProduct.mrpUnit || "per kg"} onChange={(e) => setEditingProduct({ ...editingProduct, mrpUnit: e.target.value })} className="rounded-lg border border-rule bg-paper-2 px-3 py-2 text-sm" />
                  </div>
                </div>

                <label className="block text-xs font-semibold">Short Description *<input required value={editingProduct.shortDescription || ""} onChange={(e) => setEditingProduct({ ...editingProduct, shortDescription: e.target.value })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal" /></label>
                <label className="block text-xs font-semibold">Full Description *<textarea required rows={3} value={editingProduct.description || ""} onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-sm font-normal" /></label>

                <div className="flex flex-wrap items-center gap-3">
                  <input value={editingProduct.image || ""} onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })} placeholder="/images/..." className="flex-1 rounded-lg border border-rule px-3 py-2 text-xs" />
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rule-strong px-3 py-2 text-xs font-semibold hover:bg-paper-3">
                    <RiUploadCloud2Line className="h-3.5 w-3.5" />
                    Upload Photo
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
                          notify("Image uploaded!");
                        } catch {
                          notify("Image upload failed");
                        }
                      }}
                    />
                  </label>
                </div>

                <label className="block text-xs font-semibold">Technical Specs (one per line: Label: Value)<textarea rows={4} value={specsText} onChange={(e) => setSpecsText(e.target.value)} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 font-mono text-xs font-normal" /></label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-xs font-semibold">Pack Sizes (comma sep)<input value={packText} onChange={(e) => setPackText(e.target.value)} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-xs font-normal" /></label>
                  <label className="text-xs font-semibold">Substrates (comma sep)<input value={substratesText} onChange={(e) => setSubstratesText(e.target.value)} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-xs font-normal" /></label>
                </div>
                <label className="block text-xs font-semibold">Applications (comma sep)<input value={appsText} onChange={(e) => setAppsText(e.target.value)} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-xs font-normal" /></label>
                <label className="block text-xs font-semibold">Features (one per line)<textarea rows={3} value={featuresText} onChange={(e) => setFeaturesText(e.target.value)} className="mt-1 w-full rounded-lg border border-rule px-3 py-2 text-xs font-normal" /></label>

                <div className="flex flex-wrap gap-5 text-xs font-semibold">
                  <label className="inline-flex items-center gap-2"><input type="checkbox" checked={editingProduct.featured ?? false} onChange={(e) => setEditingProduct({ ...editingProduct, featured: e.target.checked })} />Featured</label>
                  <label className="inline-flex items-center gap-2"><input type="checkbox" checked={editingProduct.inStock ?? true} onChange={(e) => setEditingProduct({ ...editingProduct, inStock: e.target.checked })} />In Stock</label>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setEditingProduct(null)} className="rounded-xl border border-rule px-4 py-2.5 text-sm font-semibold">Cancel</button>
                  <button type="submit" disabled={busy} className="btn-primary px-4 py-2 rounded-xl px-6 py-2.5 text-sm font-bold">
                    {busy ? "Saving..." : "Save Product"}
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
