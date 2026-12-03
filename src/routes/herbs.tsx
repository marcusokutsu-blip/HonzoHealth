import { createFileRoute, Link } from "@tanstack/react-router";
import { HERBS } from "@/lib/honzo/herbs";
import { isTradition, TRADITIONS, traditionById } from "@/lib/honzo/traditions";
import type { TraditionId } from "@/lib/honzo/types";
import { Shell } from "@/components/honzo/shell";

type HerbSearch = { q?: string; tradition?: TraditionId };

export const Route = createFileRoute("/herbs")({
  validateSearch: (search: Record<string, unknown>): HerbSearch => ({
    q: typeof search.q === "string" && search.q ? search.q : undefined,
    tradition: isTradition(search.tradition) ? search.tradition : undefined,
  }),
  component: HerbsPage,
});

function HerbsPage() {
  const q = Route.useSearch().q ?? "";
  const tradition = Route.useSearch().tradition ?? "all";
  const needle = q.trim().toLowerCase();
  const shown = HERBS.filter((herb) => {
    const traditionOk = tradition === "all" || herb.traditions.includes(tradition);
    if (!traditionOk) return false;
    if (!needle) return true;
    const hay = [herb.name, herb.latin, ...herb.aka, herb.summary].join(" ").toLowerCase();
    return hay.includes(needle);
  });

  return (
    <Shell>
      <div className="flex flex-col gap-5">
        <header>
          <p className="text-xs tracking-widest text-cyan">PANTRY</p>
          <h1 className="font-display text-5xl text-gold">Herbs and foods</h1>
          <p className="mt-2 max-w-xl leading-relaxed text-muted">
            Plants and a few staple foods, with the compounds that explain the taste or the tradition. Not a dosing index.
          </p>
        </header>
        <form className="flex flex-col gap-3 sm:flex-row" method="get" action="/herbs">
          <input
            key={q}
            name="q"
            defaultValue={q}
            placeholder="Ginger, haldi, mucilage…"
            className="min-h-12 flex-1 rounded-2xl border border-line bg-surface px-4 text-base text-fg outline-none placeholder:text-muted focus:border-cyan"
          />
          <input type="hidden" name="tradition" value={tradition} />
          <button className="inline-flex min-h-11 items-center justify-center rounded-full bg-cyan px-5 text-sm font-medium text-ink" type="submit">
            Filter
          </button>
        </form>
        <div className="flex flex-wrap gap-2">
          <TraditionChip id="all" current={tradition} q={q} label="All" />
          {TRADITIONS.map((item) => (
            <TraditionChip key={item.id} id={item.id} current={tradition} q={q} label={item.name} />
          ))}
        </div>
        <p className="text-sm text-muted">{shown.length} shown</p>
        <ul className="flex flex-col gap-2">
          {shown.map((herb) => (
            <li key={herb.id}>
              <Link
                to="/herbs/$id"
                params={{ id: herb.id }}
                className="block rounded-2xl border border-line bg-surface px-4 py-3 no-underline hover:border-gold"
              >
                <span className="block text-fg">{herb.name}</span>
                <span className="text-sm text-muted">{herb.latin}</span>
                <span className="mt-1 block text-sm text-gold">
                  {herb.traditions.map((id) => traditionById(id).name).join(" · ")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Shell>
  );
}

function TraditionChip({
  id,
  current,
  q,
  label,
}: {
  id: TraditionId | "all";
  current: TraditionId | "all";
  q: string;
  label: string;
}) {
  const on = id === current;
  return (
    <Link
      to="/herbs"
      search={{
        ...(q ? { q } : {}),
        ...(id !== "all" ? { tradition: id } : {}),
      }}
      className={
        on
          ? "inline-flex min-h-11 items-center rounded-full border border-gold px-4 text-sm text-gold no-underline"
          : "inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-fg no-underline hover:border-gold"
      }
    >
      {label}
    </Link>
  );
}
