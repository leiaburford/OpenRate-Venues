import { isAdminRequest } from "@/lib/auth";
import { listUpgradeRequests } from "@/lib/checkout";
import { listInquiries } from "@/lib/inquiries";
import { listVenues } from "@/lib/venues";
import { AdminLogin } from "@/components/AdminLogin";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin",
  description: "Admin desk for OpenRate Venues listings, inquiries, and upgrades.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/admin" },
};

export default async function AdminPage() {
  const authed = await isAdminRequest();
  if (!authed) return <AdminLogin />;
  const [inquiries, venues, upgrades] = await Promise.all([listInquiries(), listVenues(), listUpgradeRequests()]);
  return (
    <AdminDashboard
      inquiries={inquiries}
      venues={venues}
      upgrades={upgrades.map((upgrade) => ({
        id: upgrade.id,
        venueSlug: upgrade.venue_slug,
        email: upgrade.email,
        tier: upgrade.tier,
        status: upgrade.status,
      }))}
    />
  );
}
