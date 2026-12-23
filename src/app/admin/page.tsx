import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  const db = await readDb();
  return <AdminDashboardClient initialData={db} adminEmail={session.email} />;
}
