import type { ReactNode } from "react";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function SiteLayout({
  children,
  trackAnalytics = true,
}: {
  children: ReactNode;
  trackAnalytics?: boolean;
}) {
  return (
    <>
      {trackAnalytics ? <AnalyticsTracker /> : null}
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main className="main-content" id="main">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
