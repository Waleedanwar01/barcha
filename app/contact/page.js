import ContactForm from "../../components/contact-form";
import Icon from "../../components/icons";
import { Faq, PageHero } from "../../components/ui";
import { faqs, siteConfig, ventures } from "../../lib/site-data";
import { buildMetadata } from "../../lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description: `Start a project with Barcha Global. Email ${siteConfig.email} — we reply within 24 hours.`,
  path: "/contact",
});

const channels = [
  { icon: "mail", label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: "chat", label: "WhatsApp", value: siteConfig.whatsapp, href: `https://wa.me/${siteConfig.whatsappHref}` },
  { icon: "phone", label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phoneHref}` },
];

export default function ContactPage() {
  const local = ventures[0];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        icon="mail"
        lines={["Let’s *talk.*"]}
        text="Tell us about your project by email, phone or WhatsApp. We’ll get back to you within 24 hours."
      />

      <section className="pb-24">
        <div className="container grid grid-cols-1 gap-8 xl:grid-cols-12">
          <div className="xl:col-span-8">
            <ContactForm />
          </div>

          <aside className="order-first grid grid-cols-1 gap-4 sm:grid-cols-2 xl:order-last xl:flex xl:flex-col xl:col-span-4">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="card group flex items-center gap-3 p-3 sm:p-4 transition hover:border-ink/20"
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="grid h-10 w-10 shrink-0 sm:h-12 sm:w-12 place-items-center rounded-2xl border border-line text-accent transition group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white">
                  <Icon name={c.icon} />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">{c.label}</span>
                  <span className="mt-1 block break-words text-sm font-medium min-[380px]:text-base text-ink">{c.value}</span>
                </span>
              </a>
            ))}

            <div className="card p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">Local service business?</p>
              <p className="mt-3 leading-relaxed text-ink/75">
                Roofing, HVAC and plumbing companies are served by our dedicated division,{" "}
                <span className="text-ink">{local.name}</span>.
              </p>
              <a href={local.link} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-ink">
                Visit {local.domain}
                <Icon name="arrowUpRight" className="h-4 w-4" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-paper-2">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-5 text-4xl font-semibold">Common questions</h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
