import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/layout/Container";
import CtaBanner from "@/components/layout/CtaBanner";
import {
  Ruler,
  Factory,
  ShoppingBag,
  PackageSearch,
  ShieldCheck,
  Shirt,
} from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Solutions — Uniform Design, Manufacturing and Fulfilment",
  description:
    "Explore UniformDirect's proposed solutions: design and development, manufacturing and quality control, ordering and fulfilment, sizing and fit, inventory, and additional products.",
  path: "/solutions",
});

const SOLUTIONS = [
  {
    id: "design",
    icon: Ruler,
    title: "Uniform design and development",
    description:
      "Institution-specific design, developed and specified before production begins.",
    items: [
      "Institution-specific colours",
      "Logos and embroidery",
      "Fabric selection",
      "Climate-appropriate materials",
      "Size specifications",
      "Product sampling",
    ],
  },
  {
    id: "manufacturing",
    icon: Factory,
    title: "Manufacturing and quality control",
    description:
      "Production coordinated against approved specifications, with consistent quality checks.",
    items: [
      "Production coordination",
      "Approved specifications",
      "Consistent sizing",
      "Material and colour checks",
      "Packaging and labelling",
      "Batch-level quality processes",
    ],
  },
  {
    id: "ordering",
    icon: ShoppingBag,
    title: "Ordering and fulfilment",
    description:
      "An institution-specific ordering experience for parents or employees, with reliable delivery.",
    items: [
      "Institution-specific ordering portal",
      "Parent or employee ordering",
      "Home delivery",
      "School collection",
      "Reordering",
      "Order tracking",
    ],
  },
  {
    id: "sizing",
    icon: ShieldCheck,
    title: "Sizing and fit",
    description:
      "A guided approach to sizing, designed to reduce avoidable exchanges.",
    items: [
      "Guided size selection",
      "Garment-specific size charts",
      "Growth allowance",
      "Optional assisted measurements",
      "Exchange support",
    ],
  },
  {
    id: "inventory",
    icon: PackageSearch,
    title: "Inventory and replenishment",
    description:
      "Visibility into stock and demand, to keep core sizes available through the year.",
    items: [
      "Demand planning",
      "Core-size availability",
      "Reorder monitoring",
      "Institution-level inventory visibility",
      "Seasonal planning",
    ],
  },
  {
    id: "additional",
    icon: Shirt,
    title: "Additional products",
    description:
      "A single programme that can extend beyond core uniform garments.",
    items: [
      "PE uniforms",
      "Sportswear",
      "Staff uniforms",
      "Bags",
      "Hats",
      "Accessories",
      "Name labels",
      "Corporate and hospitality uniforms",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="A complete, proposed uniform solution"
        description="UniformDirect is developing each part of the uniform journey as a coordinated service — from design through to replenishment."
        crumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2">
            {SOLUTIONS.map((solution) => (
              <div
                key={solution.id}
                id={solution.id}
                className="scroll-mt-24 rounded-2xl border border-line bg-white p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-ivory">
                  <solution.icon size={20} aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-display text-xl font-medium text-ink">
                  {solution.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {solution.description}
                </p>
                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2">
                  {solution.items.map((item) => (
                    <li key={item} className="text-sm text-ink/80">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Reviewing your uniform supplier or planning a new programme?"
        description="Tell us about your institution and current uniform arrangement."
      />
    </>
  );
}
