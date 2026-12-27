import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingContactRail } from "@/components/FloatingContactRail";
import { MotionDirector } from "@/components/MotionDirector";
import { InkCentrePopup } from "@/components/InkCentrePopup";
import { readDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const db = await readDb();
  return (
    <div className="flex min-h-screen flex-col">
      <MotionDirector />
      <Navbar settings={db.settings} />
      <main className="flex-1">{children}</main>
      <Footer settings={db.settings} categories={db.categories} />
      <InkCentrePopup
        turnaroundLabel={db.settings.inkKitchen.turnaroundLabel}
        deltaETarget={db.settings.inkKitchen.deltaETarget}
      />
      <FloatingContactRail
        whatsappNumber={db.settings.whatsappNumber}
        phoneRaw={db.settings.phoneRaw}
      />
    </div>
  );
}
