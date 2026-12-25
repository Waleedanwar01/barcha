import { CtaBanner, PageHero, ProcessGrid, SectionHeading, ServiceCard } from "../../components/ui";
import { processSteps, services } from "../../lib/site-data";
import { buildMetadata } from "../../lib/seo";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Web development, e-commerce, WordPress, UI/UX, branding, SEO, performance marketing and AI automation — delivered by one senior team.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        icon="layers"
        lines={["What we *do.*"]}
        text="Choose one service or work with us from planning to launch. You’ll get a written scope and timeline before we start."
      />

      <section className="pb-24">
        <div className="container grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} heading="h2" />
          ))}
        </div>
      </section>

      <section className="section bg-paper-2">
        <div className="container">
          <SectionHeading eyebrow="Process" title="How we *work.*" />
          <ProcessGrid steps={processSteps} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
