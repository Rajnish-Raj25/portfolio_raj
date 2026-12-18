import type { ReactNode } from "react";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { BackToTop } from "@/components/back-to-top";
import { ScrollProgress } from "@/components/scroll-progress";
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
      <ScrollProgress />
      {trackAnalytics ? <AnalyticsTracker /> : null}
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main className="main-content" id="main">
        {children}
      </main>
      <BackToTop />
      <SiteFooter />
    </>
  );
}
