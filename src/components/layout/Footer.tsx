import Link from "next/link";
import Container from "./Container";
import Logo from "@/components/ui/Logo";
import {
  CONTACT_EMAIL,
  BOOKING_URL,
  FOOTER_SOLUTIONS,
  FOOTER_COMPANY,
  FOOTER_LEGAL,
} from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink">
      <Container className="py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">
              UniformDirect is developing a complete uniform service for
              independent international schools — connecting manufacturing,
              design, sizing, ordering and fulfilment.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="focus-ring mt-4 inline-block rounded text-sm text-ivory/80 hover:text-sand"
            >
              {CONTACT_EMAIL}
            </a>
            {BOOKING_URL && (
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring mt-2 block rounded text-sm text-ivory/80 hover:text-sand"
              >
                Book a discovery call
              </a>
            )}
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ivory/50">
              Solutions
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_SOLUTIONS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="focus-ring rounded text-sm text-ivory/75 hover:text-sand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ivory/50">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_COMPANY.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="focus-ring rounded text-sm text-ivory/75 hover:text-sand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ivory/50">
              Legal
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LEGAL.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="focus-ring rounded text-sm text-ivory/75 hover:text-sand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-ivory/10 pt-8">
          <p className="max-w-2xl text-xs leading-relaxed text-ivory/45">
            UniformDirect is currently developing its service and engaging
            with prospective pilot partners. Features and availability may
            change as the platform and operating model are refined.
          </p>
          <p className="mt-4 text-xs text-ivory/40">
            © {year} UniformDirect. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
