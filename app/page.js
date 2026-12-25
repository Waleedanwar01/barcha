import Portfolio from "../components/portfolio";
import Link from "next/link";
import Icon from "../components/icons";
import { Cover, ServiceRibbon } from "../components/paper";
import {
  Accent,
  CtaBanner,
  ProcessGrid,
  SectionHeading,
  ServiceList,
  StatsBand,
  VentureShowcase,
} from "../components/ui";
import { founders, highlights, processSteps, projects, services, ventures } from "../lib/site-data";

export default function HomePage() {
  return (
    <>
      <Cover />
      <ServiceRibbon />

      <section className="section" id="work">
        <div className="container">
          <SectionHeading
            eyebrow="Portfolio"
            title="Selected *work.*"
            action={
              <Link href="/work" className="btn-ghost">
                All projects <Icon name="arrowUpRight" />
              </Link>
            }
          />
          <Portfolio projects={projects.slice(0, 4)} />
        </div>
      </section>

      <section className="theme-dark section torn bg-paper">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="What we *do.*"
            action={
              <Link href="/services" className="btn-ghost">
                All services <Icon name="arrowUpRight" />
              </Link>
            }
          />
          <ServiceList services={services} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3"><span className="eyebrow">About us</span></div>
            <div className="lg:col-span-9">
              <h2 className="text-4xl font-bold leading-[1.06] tracking-[-0.045em] md:text-6xl">
                <Accent text="One team for your website, brand and *marketing.*" />
              </h2>
              <p className="muted my-6 max-w-2xl text-lg">
                You work directly with Barcha Global’s founders, {founders.map((f) => f.name).join(" and ")}.
                We plan your project, build it and track what visitors do after launch.
              </p>
              <Link href="/about" className="text-link">Meet the founders <Icon name="arrowUpRight" /></Link>
            </div>
          </div>
          <div className="mt-16"><StatsBand items={highlights} /></div>
        </div>
      </section>

      <section className="section bg-paper-2">
        <div className="container">
          <SectionHeading eyebrow="Our process" title="How we *work.*" />
          <ProcessGrid steps={processSteps} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Our ventures" title="Built *in-house.*" />
          {ventures.map((v) => <VentureShowcase key={v.name} venture={v} />)}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
