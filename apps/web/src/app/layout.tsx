import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/page-metadata";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "Rajnish Raj | Full Stack Software Engineer",
    template: "%s | Rajnish Raj",
  },
  description:
    "Full Stack Software Engineer building enterprise products across CRM, learning, and tax compliance, and exploring AI-powered software experiences.",
  openGraph: {
    title: "Rajnish Raj | Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer building enterprise products across CRM, learning, and tax compliance, and exploring AI-powered software experiences.",
    type: "website",
    siteName: "Rajnish Raj Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html data-scroll-behavior="smooth" lang="en">
      <body>{children}</body>
    </html>
  );
}
