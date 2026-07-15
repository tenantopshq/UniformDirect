"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Container from "./Container";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import MobileNav from "./MobileNav";
import { NAV_LINKS } from "@/lib/constants";
import { Menu } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-ivory/85 backdrop-blur-md"
          : "border-b border-transparent bg-ivory"
      }`}
    >
      <Container className="flex h-18 items-center justify-between py-4">
        <Link href="/" className="focus-ring rounded" aria-label="UniformDirect home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring rounded text-sm font-medium text-ink/80 transition-colors hover:text-teal"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="/pilot-programme" variant="primary">
            Discuss a Pilot
          </Button>
        </div>

        <button
          type="button"
          className="focus-ring rounded-lg p-2 text-ink lg:hidden"
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={24} aria-hidden="true" />
        </button>
      </Container>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
