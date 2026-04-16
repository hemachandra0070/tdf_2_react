import Link from "next/link";
import { FOOTER_CAPABILITY_LINKS, FOOTER_COMPANY_LINKS } from "@/components/siteData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 bg-bg px-0 pb-6 pt-12 text-[#bfbfbf]">
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="text-xl font-bold text-ink">
              TheDigifac
            </Link>
            <p className="mt-2">
              Engineering-led low-code, AI, and digital transformation consulting for global enterprise teams.
            </p>
          </div>
          <div>
            <h4 className="mb-2 text-base text-ink">Company</h4>
            {FOOTER_COMPANY_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="mb-1 block text-[0.9rem] text-[#d5d5d5]">
                {link.label}
              </Link>
            ))}
          </div>
          <div>
            <h4 className="mb-2 text-base text-ink">Capabilities</h4>
            {FOOTER_CAPABILITY_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="mb-1 block text-[0.9rem] text-[#d5d5d5]">
                {link.label}
              </Link>
            ))}
          </div>
          <div>
            <h4 className="mb-2 text-base text-ink">Connect</h4>
            <Link href="/contact" className="mb-1 block text-[0.9rem] text-[#d5d5d5]">
              Contact
            </Link>
            <a href="mailto:hello@thedigifac.com" className="mb-1 block text-[0.9rem] text-[#d5d5d5]">
              hello@thedigifac.com
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[0.9rem] text-[#d5d5d5]"
            >
              LinkedIn
            </a>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-4 text-[0.85rem]">
          <span>Copyright {year} TheDigifac.</span>
          <span>Built for speed, scale, and governance.</span>
        </div>
      </div>
    </footer>
  );
}
