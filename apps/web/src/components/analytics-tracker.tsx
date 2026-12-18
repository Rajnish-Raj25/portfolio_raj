"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type TrackedEventType = "page_view" | "project_view" | "resume_download" | "cta_click";

const apiBaseUrl =
  (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1")
    .replace(/\/+$/, "");

let analyticsFailureReported = false;

function trackEvent(
  eventType: TrackedEventType,
  pagePath: string,
  options: { eventLabel?: string; projectSlug?: string } = {},
) {
  const body = JSON.stringify({
    eventType,
    pagePath: pagePath.slice(0, 256),
    ...options,
  });

  void fetch(`${apiBaseUrl}/analytics/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Analytics API returned HTTP ${response.status}.`);
      }
    })
    .catch((error: unknown) => {
      if (!analyticsFailureReported) {
        analyticsFailureReported = true;
        console.warn(
          "Analytics could not be recorded; portfolio interactions are unaffected.",
          error,
        );
      }
    });
}

export function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    trackEvent("page_view", pathname);
    const projectMatch = pathname.match(/^\/projects\/([a-z0-9]+(?:-[a-z0-9]+)*)$/);
    if (projectMatch) {
      trackEvent("project_view", pathname, {
        projectSlug: projectMatch[1],
      });
    }
  }, [pathname]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) {
        return;
      }

      const target = event.target.closest<HTMLElement>(
        "[data-analytics-event]",
      );
      if (!target) {
        return;
      }

      const eventType = target.dataset.analyticsEvent;
      const eventLabel = target.dataset.analyticsLabel;
      if (eventType === "resume_download") {
        trackEvent("resume_download", window.location.pathname, {
          eventLabel,
        });
      } else if (eventType === "cta_click" && eventLabel) {
        trackEvent("cta_click", window.location.pathname, { eventLabel });
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
