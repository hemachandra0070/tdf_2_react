"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "@/components/siteData";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-[100] border-b border-[#1f1f1f] bg-bg backdrop-blur">
      <div className="container-shell flex min-h-[82px] items-center justify-between gap-4">
        <Link href="/" aria-label="TheDigifac home" className="block">
          <Image
            className="h-[70px] w-auto max-w-[200px]"
            src="/tdf_logo_1.png"
            alt="TheDigifac"
            width={200}
            height={70}
            priority
          />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-[0.92rem] font-semibold text-[#f0f0f0] transition hover:text-ink ${
                isActive(link.href)
                  ? "text-ink after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:bg-ink"
                  : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact#book" className="btn btn-primary hidden lg:inline-flex">
            Book a Consultation
          </Link>
          <button
            type="button"
            className="inline-grid h-[42px] w-[42px] place-items-center rounded-[10px] border border-line bg-bg p-0 text-[0.95rem] text-ink lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            Menu
          </button>
        </div>
      </div>

      {open ? (
        <div className="container-shell flex flex-col gap-3 pb-4 lg:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`py-1 text-[0.92rem] font-semibold text-[#f0f0f0] ${isActive(link.href) ? "text-ink" : ""}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact#book" className="btn btn-primary w-fit" onClick={() => setOpen(false)}>
            Book a Consultation
          </Link>
        </div>
      ) : null}
    </header>
  );
}
