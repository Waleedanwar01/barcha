import Link from "next/link";

export function LogoMark({ className = "h-10 w-10" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="currentColor" />
      <g className="text-paper">
        <rect x="11" y="8.5" width="4.6" height="23" rx="2.3" fill="currentColor" />
        <circle cx="20.6" cy="23.6" r="6.1" fill="none" strokeWidth="4.6" stroke="currentColor" />
      </g>
      <circle cx="29.2" cy="11.2" r="3" fill="#2F5BFF" />
    </svg>
  );
}

export default function Logo({ onClick }) {
  return (
    <Link href="/" className="wordmark" aria-label="BarchaGlobal. Home" onClick={onClick}>
      <LogoMark />
      <span>barcha<span className="font-medium">global</span><span className="text-brand-500">.</span></span>
    </Link>
  );
}
