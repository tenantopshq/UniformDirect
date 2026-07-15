import Container from "./Container";
import Breadcrumbs from "./Breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  crumbs: { label: string; href?: string }[];
};

export default function PageHero({ eyebrow, title, description, crumbs }: PageHeroProps) {
  return (
    <section className="weave-bg border-b border-line bg-ivory pb-14 pt-10 sm:pt-14">
      <Container>
        <Breadcrumbs items={crumbs} />
        <p className="mb-3 mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-teal">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-balance font-display text-4xl font-medium text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
          {description}
        </p>
      </Container>
    </section>
  );
}
