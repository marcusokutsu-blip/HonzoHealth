import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Mark } from "./mark";

const NAV = [
  { to: "/", label: "Discomfort" },
  { to: "/groceries", label: "Grocery" },
  { to: "/herbs", label: "Herbs" },
  { to: "/about", label: "Boundaries" },
] as const;

export const btnPrimary =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-cyan px-5 text-sm font-medium text-ink transition-opacity duration-200 hover:opacity-90";

export const btnQuiet =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface px-4 text-sm text-fg transition-colors duration-200 hover:border-cyan";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-4">
          <Link to="/" className="flex items-center gap-3 no-underline">
            <Mark className="h-10 w-8 text-cyan" />
            <span>
              <span className="block text-xs tracking-widest text-muted">MAKAMI</span>
              <span className="font-display text-4xl leading-none text-gold">HonzoHealth</span>
            </span>
          </Link>
          <nav className="flex flex-wrap gap-2" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-fg no-underline transition-colors duration-200 hover:border-gold"
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "inline-flex min-h-11 items-center rounded-full border border-gold bg-raise px-4 text-sm text-gold no-underline" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main id="content" className="mx-auto max-w-3xl px-4 py-6">
        {children}
      </main>
      <footer className="mx-auto max-w-3xl px-4 pb-16 text-sm leading-relaxed text-muted">
        Nothing you type is saved to an account. Words in the address bar stay on this device so Back works.
      </footer>
    </div>
  );
}

export function Disclaimer() {
  return (
    <p className="border border-line bg-raise px-4 py-3 text-sm leading-relaxed text-muted">
      <span className="text-gold">Kitchen traditions, not medicine.</span> Teas, food, shakes, steams, and tinctures here are household ideas for ordinary discomfort. They do not diagnose or treat. Tinctures are named without doses. Emergencies, pregnancy, and infants are out of scope.
    </p>
  );
}

export function Seam() {
  return (
    <div className="flex items-center gap-3 py-1" aria-hidden="true">
      <span className="h-px flex-1 bg-line" />
      <span className="size-1.5 rotate-45 bg-gold" />
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
