import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { profile } from "@/lib/portfolio-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <span>© {new Date().getFullYear()} Rajnish Raj · Bengaluru, India</span>
        <div className="footer-links">
          <a href={profile.github} rel="noreferrer" target="_blank">
            GitHub
          </a>
          <a href={profile.linkedin} rel="noreferrer" target="_blank">
            LinkedIn
          </a>
          <Link
            data-analytics-event="cta_click"
            data-analytics-label="contact"
            href="/contact"
          >
            Contact
          </Link>
          <a aria-label="Back to top" href="#top">
            <ArrowUpRight aria-hidden="true" size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
