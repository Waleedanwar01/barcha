import Image from "next/image";
import Link from "next/link";
import { useId } from "react";
import Icon from "./icons";
import { hero } from "../lib/site-data";

export function Asterisk({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="8">
      <path d="M24 1v46M1 24h46M7.5 7.5l33 33m0-33-33 33" />
    </svg>
  );
}

/** A printed globe with the agency name set on an actual circular baseline. */
export function Stamp({ className = "" }) {
  const pathId = useId();
  return (
    <svg viewBox="0 0 144 144" className={`agency-stamp ${className}`} aria-hidden="true">
      <defs>
        <path id={pathId} d="M72 72m-51 0a51 51 0 1 1 102 0a51 51 0 1 1-102 0" />
      </defs>
      <circle cx="72" cy="72" r="69" fill="currentColor" stroke="#fffdf7" strokeWidth="5" />
      <g fill="#131311">
        <text fontSize="14.6" fontWeight="790" letterSpacing="1.95">
          <textPath href={`#${pathId}`} startOffset="25%" textAnchor="middle">BARCHA GLOBAL</textPath>
          <textPath href={`#${pathId}`} startOffset="75%" textAnchor="middle">DIGITAL AGENCY</textPath>
        </text>
        <circle cx="16" cy="72" r="3.3" />
        <circle cx="128" cy="72" r="3.3" />
      </g>
      <g stroke="#131311" strokeWidth="2.7" fill="none" transform="rotate(-28 72 72)">
        <circle cx="72" cy="72" r="41" />
        <ellipse cx="72" cy="72" rx="20" ry="41" />
        <path d="M72 31v82M31 72h82M38 49Q72 61 106 49M38 95Q72 83 106 95" />
      </g>
    </svg>
  );
}

function HeroCollage() {
  return (
    <div className="hero-collage" aria-hidden="true">
      <Image src="/paper/david.webp" alt="" width={1254} height={1254}
        sizes="(max-width: 760px) 88vw, (max-width: 1450px) 48vw, 720px"
        priority quality={88} className="hero-bust" />
      <Asterisk className="cut-star" />
      <svg className="sketch-sparks" viewBox="0 0 84 86" fill="currentColor">
        <path d="M28 8Q30 39 55 41Q32 44 29 75Q26 45 1 43Q23 38 28 8Z" />
        <path d="M62 0Q63 17 79 19Q66 21 63 38Q60 21 49 20Q59 17 62 0Z" />
      </svg>
      <svg className="sketch-arrow" viewBox="0 0 190 94" fill="none" stroke="currentColor" strokeWidth="3.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 80c37-2 111-36 89-68C80-5 40 28 69 50c29 23 77 7 112-24" />
        <path d="M149 26l35-3-6 31" />
      </svg>
      <Stamp />
    </div>
  );
}

export function Cover() {
  return (
    <section className="container cover">
      <div className="cover-copy">
        <p className="kicker"><Asterisk />{hero.eyebrow}</p>
        <h1>
          {hero.lines.slice(0, -1).map((line) => <span key={line}>{line} </span>)}
          <span className="cut-title">
            {hero.lines.at(-1)}
            <svg className="pen-marks" viewBox="0 0 64 70" fill="currentColor" aria-hidden="true">
              <path d="M6 41Q12 18 18 4Q24-2 25 7L10 41Q7 47 6 41ZM20 49Q42 24 55 18Q61 21 56 25L24 51Q18 55 20 49ZM28 63Q43 57 60 57Q65 59 61 64L30 67Q24 66 28 63Z" />
            </svg>
          </span>
        </h1>
        <p className="cover-description">{hero.text}</p>
        <div className="cover-actions">
          <Link href="/contact" className="btn-accent">
            Start a project <Icon name="arrowUpRight" strokeWidth={2.25} />
          </Link>
          <Link href="#work" className="text-link">
            View our work <Icon name="arrow" className="h-5 w-5 rotate-90" strokeWidth={2.05} />
          </Link>
        </div>
      </div>
      <HeroCollage />
    </section>
  );
}

const specialties = ["Web Design", "Development", "Branding", "E-commerce", "SEO & AI Search", "Paid Media", "Automation"];

export function ServiceRibbon() {
  return (
    <div className="ribbon-wrap" aria-hidden="true">
      <div className="ribbon torn">
        <div className="ribbon-roll">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {specialties.map((label) => (
                <span key={label}><Asterisk />{label}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
