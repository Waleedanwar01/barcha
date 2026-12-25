import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "../lib/site-data";
import Icon from "./icons";
import { Asterisk, Stamp } from "./paper";

export function Accent({ text }) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") ? (
      <em key={i} className="accent">{part.slice(1, -1)}</em>
    ) : part,
  );
}

export function SectionHeading({ eyebrow, title, text, action, align = "left" }) {
  const center = align === "center";
  return (
    <div className={`mb-10 flex flex-col gap-6 md:mb-14 ${center
      ? "items-center text-center"
      : "items-start md:flex-row md:items-end md:justify-between"}`}>
      <div className="max-w-3xl">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="section-title"><Accent text={title} /></h2>
        {text && <p className="muted mt-5 max-w-xl text-lg leading-relaxed">{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHero({ eyebrow, lines, text, icon, children }) {
  return (
    <section className="container page-hero">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="page-title">
          {lines.map((line) => (
            <span className="block" key={line}><Accent text={line} /> </span>
          ))}
        </h1>
        {text && <p className="muted mt-6 max-w-2xl text-lg leading-relaxed md:text-xl">{text}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
      <div className="page-graphic" aria-hidden="true">
        <Asterisk className="page-star" />
        {icon ? (
          <div className="icon-print">
            <Icon name={icon} className="h-3/5 w-3/5" strokeWidth={1.5} />
          </div>
        ) : (
          <Stamp />
        )}
      </div>
    </section>
  );
}

export function StatsBand({ items }) {
  return (
    <dl className="grid grid-cols-2 gap-7 border-y border-ink/20 py-9 md:grid-cols-4 md:py-12">
      {items.map((s) => (
        <div key={s.label} className="flex flex-col-reverse justify-end">
          <dt className="muted mt-3 text-sm">{s.label}</dt>
          <dd className="font-display text-5xl font-bold leading-none tracking-[-0.035em] lg:text-7xl">
            {s.count}<span className="text-accent">{s.suffix}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ServiceList({ services }) {
  return (
    <ul className="border-t border-ink/25">
      {services.map((s, i) => (
        <li key={s.slug}>
          <Link
            href={`/services/${s.slug}`}
            className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-ink/25 py-6 lg:grid-cols-[50px_1.4fr_1fr_auto] lg:gap-8 lg:py-8"
          >
            <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-xl font-semibold leading-tight tracking-[-0.025em] transition group-hover:text-accent md:text-4xl">
              {s.title}
            </h3>
            <p className="muted hidden max-w-sm leading-relaxed lg:block">{s.short}</p>
            <span className="round-link group-hover:rotate-45 group-hover:bg-accent group-hover:text-paper">
              <Icon name="arrowUpRight" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ServiceCard({ service, index = 0, heading: Heading = "h3" }) {
  return (
    <Link href={`/services/${service.slug}`} className="service-card card group flex flex-col p-7">
      <div className="flex items-center justify-between">
        <span className="service-icon"><Icon name={service.icon} className="h-7 w-7" /></span>
        <span className="font-mono text-xs text-ink/70">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <Heading className="mt-7 text-2xl font-bold leading-tight">{service.title}</Heading>
      <p className="muted mt-3 flex-1 leading-relaxed">{service.short}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
        Explore <Icon name="arrowUpRight" className="h-5 w-5 transition group-hover:rotate-45" />
      </span>
    </Link>
  );
}

export function VentureShowcase({ venture }) {
  return (
    <div className="venture">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest">{venture.label}</p>
          <h3 className="mt-4 text-4xl font-bold tracking-[-0.03em] md:text-6xl">{venture.name}</h3>
          <p className="muted mt-5 max-w-lg leading-relaxed">{venture.text}</p>
          <a href={venture.link} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
            Visit {venture.domain} <Icon name="arrowUpRight" />
          </a>
        </div>
        <Image src={venture.image} width={1440} height={900} sizes="(min-width: 1024px) 42vw, 90vw"
          alt={`${venture.name} website`} className="rotate-2 border-8 border-white shadow-xl" />
      </div>
      <details className="group mt-12 border-t border-ink/30">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 pt-6 font-semibold [&::-webkit-details-marker]:hidden">
          Services and pricing
          <Icon name="plus" className="h-6 w-6 transition group-open:rotate-45" />
        </summary>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <ul className="grid gap-3 sm:grid-cols-2">
            {venture.services.map((service) => (
              <li key={service} className="flex items-center gap-2 text-sm">
                <Icon name="check" className="h-4 w-4 shrink-0" />{service}
              </li>
            ))}
          </ul>
          <dl className="grid gap-3">
            {venture.facts.map((f) => (
              <div key={f.label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm">
                <dt className="font-bold">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </details>
    </div>
  );
}

export function ProcessGrid({ steps }) {
  return (
    <ol className="notes grid gap-x-6 gap-y-10 pt-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s) => (
        <li key={s.step} className="note">
          <span className="font-mono text-sm font-bold">Step {s.step}</span>
          <h3 className="mb-3 mt-10 text-3xl font-bold">{s.title}</h3>
          <p className="leading-relaxed">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function CtaBanner({ title = "Have a project *in mind?*" }) {
  return (
    <section className="theme-dark torn invitation">
      <div className="container grid items-center gap-9 py-16 md:py-24 lg:grid-cols-[1.5fr_1fr]">
        <h2 className="font-bold leading-[.98] tracking-[-.04em]"><Accent text={title} /></h2>
        <div>
          <p className="max-w-md text-lg">Tell us what you’re building. We reply to every enquiry within 24 hours.</p>
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <Link href="/contact" className="btn-primary">
              Start a project <Icon name="arrowUpRight" />
            </Link>
            <a href={`mailto:${siteConfig.email}`} className="text-link">Email us</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq({ items }) {
  return (
    <div className="border-t border-ink/20">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-ink/20 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="round-link group-open:rotate-45 group-open:bg-ink group-open:text-paper">
              <Icon name="plus" />
            </span>
          </summary>
          <p className="muted mt-4 max-w-2xl leading-relaxed">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
