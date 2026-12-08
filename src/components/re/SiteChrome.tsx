import { CONTACT_URL } from "./links";

const WHATSAPP_URL = "https://wa.me/923454550929";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <img
      src="/logo.png"
      alt="Eazisols Real Estate"
      width={800}
      height={534}
      className={`w-auto object-contain ${className}`}
    />
  );
}

const nav = [
  { href: "#services", label: "Services" },
  { href: "#workflows", label: "Workflows" },
  { href: "#case-study", label: "Case study" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink-border bg-ink/70 text-ink-foreground backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <a href="https://eazisols.com" className="shrink-0">
          <BrandLogo className="h-12 sm:h-16" />
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-ink-muted transition-colors hover:text-ink-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={CONTACT_URL}
          className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
        >
          Discuss Your Project
        </a>
      </div>
    </header>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp at +92 345 4550929"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center overflow-hidden rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" aria-hidden="true">
        <path
          d="M9.2 10.1h12.1c1.4 0 2.5 1.1 2.5 2.5v6.3c0 1.4-1.1 2.5-2.5 2.5h-4.6l-3.7 2.9v-2.9H9.2c-1.4 0-2.5-1.1-2.5-2.5v-6.3c0-1.4 1.1-2.5 2.5-2.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          fill="currentColor"
          transform="translate(12.35 12.2) scale(0.33)"
          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
        />
      </svg>
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-border bg-ink text-ink-muted">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-sm md:flex-row md:items-center md:justify-between md:px-8">
        <a href="https://eazisols.com" className="shrink-0">
          <BrandLogo className="h-12" />
        </a>
        <div className="flex gap-6">
          <a href="https://eazisols.com" className="hover:text-ink-foreground">eazisols.com</a>
          <a href={CONTACT_URL} className="hover:text-ink-foreground">Contact</a>
        </div>
      </div>
    </footer>
  );
}
