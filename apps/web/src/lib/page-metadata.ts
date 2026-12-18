import type { Metadata } from "next";

export function getSiteUrl(): URL {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (configuredUrl) {
    return new URL(configuredUrl);
  }

  const vercelDeploymentUrl = process.env.VERCEL_URL;
  return new URL(
    vercelDeploymentUrl
      ? `https://${vercelDeploymentUrl}`
      : "http://localhost:3000",
  );
}

export function createPageMetadata(
  title: string,
  description: string,
  canonical: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | Rajnish Raj`,
      description,
      url: canonical,
      type: "website",
    },
  };
}
