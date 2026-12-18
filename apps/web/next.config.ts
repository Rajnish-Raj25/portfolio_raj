import type { NextConfig } from "next";

const isVercelProduction = process.env.VERCEL_ENV === "production";

function getApiBaseUrl(): string | undefined {
  const configuredUrl = process.env.API_BASE_URL;
  if (!configuredUrl) {
    if (isVercelProduction) {
      throw new Error("API_BASE_URL must be configured for Vercel production.");
    }
    return undefined;
  }

  let url: URL;
  try {
    url = new URL(configuredUrl);
  } catch {
    throw new Error("API_BASE_URL must be a valid absolute URL.");
  }

  const path = url.pathname.replace(/\/+$/, "");
  if (
    (url.protocol !== "http:" && url.protocol !== "https:") ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    path !== "/api/v1" ||
    (isVercelProduction && url.protocol !== "https:")
  ) {
    throw new Error(
      "API_BASE_URL must be an HTTPS API origin ending in /api/v1 for Vercel production.",
    );
  }

  return `${url.origin}${path}`;
}

if (isVercelProduction) {
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configuredSiteUrl) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL must be configured for Vercel production.",
    );
  }

  let siteUrl: URL;
  try {
    siteUrl = new URL(configuredSiteUrl);
  } catch {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a valid absolute URL.");
  }

  if (
    siteUrl.protocol !== "https:" ||
    siteUrl.username ||
    siteUrl.password ||
    siteUrl.pathname !== "/" ||
    siteUrl.search ||
    siteUrl.hash
  ) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL must be an HTTPS origin without a path.",
    );
  }
}

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const apiBaseUrl = getApiBaseUrl();

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async rewrites() {
    return apiBaseUrl
      ? [
          {
            source: "/api/v1/:path*",
            destination: `${apiBaseUrl}/:path*`,
          },
        ]
      : [];
  },
};

export default nextConfig;
