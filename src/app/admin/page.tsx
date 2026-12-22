import { isAdminRequest } from "@/lib/auth";
import { listInquiries } from "@/lib/inquiries";
import { listVenues } from "@/lib/venues";
import { AdminLogin } from "@/components/AdminLogin";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authed = await isAdminRequest();
  if (!authed) return <AdminLogin />;
  const [inquiries, venues] = await Promise.all([listInquiries(), listVenues()]);
  return <AdminDashboard inquiries={inquiries} venues={venues} />;
}
