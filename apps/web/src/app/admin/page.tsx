import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin-dashboard";
import { PageHeading } from "@/components/page-heading";
import { SiteLayout } from "@/components/site-layout";

export const metadata: Metadata = {
  title: "Admin",
  description: "Private portfolio content management.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <SiteLayout trackAnalytics={false}>
      <div className="site-shell">
        <PageHeading
          description="Manage portfolio content and incoming messages."
          eyebrow="Private workspace"
          title="Admin dashboard."
        />
        <div className="page-content">
          <AdminDashboard />
        </div>
      </div>
    </SiteLayout>
  );
}
