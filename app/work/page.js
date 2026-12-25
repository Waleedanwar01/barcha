import Portfolio from "../../components/portfolio";
import { CtaBanner, PageHero, SectionHeading, StatsBand, VentureShowcase } from "../../components/ui";
import { highlights, projects, ventures } from "../../lib/site-data";
import { buildMetadata } from "../../lib/seo";

export const metadata = buildMetadata({
  title: "Work",
  description:
    "Selected websites, platforms and e-commerce stores designed and built by Barcha Global for clients in the UK, UAE, US and Australia.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        lines={["Our *work.*"]}
        text="From booking a court in the UK to renting a car in Dubai, explore the websites, stores and platforms we’ve built."
      />

      <section className="pb-20">
        <div className="container">
          <Portfolio projects={projects} filterable />
          <p className="muted mt-16 text-center text-sm">
            Client names are kept confidential. Detailed case studies are available on request.
          </p>
        </div>
      </section>

      <section className="container">
        <StatsBand items={highlights} />
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Our ventures" title="Companies we *build & operate.*" />
          {ventures.map((v) => (
            <VentureShowcase key={v.name} venture={v} />
          ))}
        </div>
      </section>

      <CtaBanner title="Want results *like these?*" />
    </>
  );
}
