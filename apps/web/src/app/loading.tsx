import { SiteLayout } from "@/components/site-layout";

export default function Loading() {
  return (
    <SiteLayout>
      <div className="site-shell">
        <div aria-live="polite" className="portfolio-loading" role="status">
          <span aria-hidden="true" className="loading-indicator" />
          Loading portfolio content...
        </div>
      </div>
    </SiteLayout>
  );
}
