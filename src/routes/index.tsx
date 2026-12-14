import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { CONCERNS, CONCERN_GROUPS } from "@/lib/honzo/concerns";
import { FORM_FILTERS, formLabel, isFormFilter, matchesFilter } from "@/lib/honzo/forms";
import { HERBS } from "@/lib/honzo/herbs";
import { lookup } from "@/lib/honzo/lookup";
import { REMEDIES } from "@/lib/honzo/remedies";
import { traditionById } from "@/lib/honzo/traditions";
import type { FormFilter, Remedy } from "@/lib/honzo/types";
import { Disclaimer, Seam, Shell, btnPrimary } from "@/components/honzo/shell";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { q?: string; form?: FormFilter } => ({
    q: typeof search.q === "string" && search.q ? search.q : undefined,
    form: isFormFilter(search.form) && search.form !== "all" ? search.form : undefined,
  }),
  component: Home,
});

function Home() {
  const q = Route.useSearch().q ?? "";
  const form = Route.useSearch().form ?? "all";
  const result = lookup(q);

  return (
    <Shell>
      <div className="flex flex-col gap-6">
        <Disclaimer />
        <header className="flex flex-col gap-3">
          <p className="text-xs tracking-widest text-cyan">HOUSEHOLD FIELD GUIDE</p>
          <h1 className="font-display text-5xl leading-tight text-gold">What feels off?</h1>
          <p className="max-w-xl text-base leading-relaxed text-muted">
            Name an ordinary discomfort. HonzoHealth answers with a kitchen pattern — wind-cold, dryness, damp, heat on the skin — and then only the part a trial or a first-aid sheet will stand behind. Teas, food, care, and undosed tinctures. {HERBS.length} pantry entries, {REMEDIES.length} preparations.
          </p>
        </header>
        <SearchForm initial={q} form={form} />
        {result.kind === "empty" ? <EmptyState /> : null}
        {result.kind === "vague" ? (
          <Notice title="Be more specific">
            Pain, sick, and tea are too broad. Try scratchy throat, bloating, restless evening, or the name of a plant.
          </Notice>
        ) : null}
        {result.kind === "urgent" || result.kind === "held" ? (
          <Notice title={result.item.title} crisis={result.item.crisis}>
            {result.item.body}
            {result.item.crisis ? (
              <span className="mt-3 flex flex-wrap gap-3">
                <a className="text-cyan underline" href="tel:988">
                  Call 988
                </a>
                <a className="text-cyan underline" href="https://988lifeline.org">
                  988lifeline.org
                </a>
              </span>
            ) : null}
          </Notice>
        ) : null}
        {result.kind === "redirect" && result.item.aim ? (
          <Notice title={result.item.title}>
            {result.item.body}
            <Link
              to="/groceries"
              search={{ aim: result.item.aim }}
              className={`${btnPrimary} mt-4`}
            >
              Open the grocery list
            </Link>
          </Notice>
        ) : null}
        {result.kind === "miss" ? (
          <Notice title="Nothing close in the catalog">
            “{result.query}” is outside this small library. It covers everyday kitchen discomforts, not diseases. Try a chip below, or move a condition like gout or diabetes to the grocery page.
          </Notice>
        ) : null}
        {result.kind === "hit" ? <Hit form={form} q={q} result={result} /> : null}
        {result.kind !== "hit" ? <ConcernChips form={form} /> : null}
      </div>
    </Shell>
  );
}

function SearchForm({ initial, form }: { initial: string; form: FormFilter }) {
  return (
    <form className="flex flex-col gap-3 sm:flex-row" method="get" action="/">
      <label className="flex-1">
        <span className="sr-only">Discomfort or herb</span>
        <input
          key={initial}
          name="q"
          defaultValue={initial}
          placeholder="Sore throat, bloating, ginger, chamomile…"
          className="min-h-12 w-full rounded-2xl border border-line bg-surface px-4 text-base text-fg outline-none placeholder:text-muted focus:border-cyan"
          autoComplete="off"
        />
      </label>
      <input type="hidden" name="form" value={form} />
      <button className={btnPrimary} type="submit">
        Look up
      </button>
    </form>
  );
}

function EmptyState() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {[
        ["Tea", "A covered cup. Ginger, chamomile, a salt gargle's cousin."],
        ["Food", "Broth, rice, kiwi, a smaller dinner."],
        ["Care", "Heat, salt water, a longer exhale, twenty minutes of cool water."],
        ["Tincture", "Named, adult, alcoholic — and never dosed here."],
      ].map(([title, copy]) => (
        <article key={title} className="rounded-2xl border border-line bg-surface p-4">
          <h2 className="font-display text-2xl text-gold">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{copy}</p>
        </article>
      ))}
    </div>
  );
}

function Notice({
  title,
  children,
  crisis,
}: {
  title: string;
  children: ReactNode;
  crisis?: boolean;
}) {
  return (
    <section className={`rounded-2xl border p-5 ${crisis ? "border-gold bg-raise" : "border-line bg-surface"}`}>
      <h2 className="font-display text-3xl text-gold">{title}</h2>
      <div className="mt-3 flex flex-col text-base leading-relaxed text-fg">{children}</div>
    </section>
  );
}

function ConcernChips({ form }: { form: FormFilter }) {
  return (
    <div className="flex flex-col gap-3">
      <Seam />
      <h2 className="font-display text-3xl text-gold">Or start from a common one</h2>
      {CONCERN_GROUPS.map((group) => {
        const items = CONCERNS.filter((concern) => concern.group === group.id);
        if (items.length === 0) return null;
        return (
          <div key={group.id} className="flex flex-col gap-2">
            <h3 className="text-xs tracking-widest text-cyan">{group.label.toUpperCase()}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((concern) => (
                <Link
                  key={concern.id}
                  to="/"
                  search={{ q: concern.aliases[0] ?? concern.name, form }}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-raise px-4 text-sm text-fg no-underline hover:border-gold"
                >
                  {concern.name}
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Hit({
  form,
  q,
  result,
}: {
  form: FormFilter;
  q: string;
  result: Extract<ReturnType<typeof lookup>, { kind: "hit" }>;
}) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-2">
        {FORM_FILTERS.map((item) => (
          <Link
            key={item.id}
            to="/"
            search={{ q, form: item.id }}
            className={
              item.id === form
                ? "inline-flex min-h-11 items-center rounded-full border border-cyan bg-raise px-4 text-sm text-cyan no-underline"
                : "inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-fg no-underline hover:border-cyan"
            }
          >
            {item.label}
          </Link>
        ))}
      </div>
      {result.concerns.map(({ concern, remedies }) => {
        const shown = remedies.filter((remedy) => matchesFilter(remedy.form, form));
        return (
          <section key={concern.id} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-xs tracking-widest text-cyan">SAME DISCOMFORT, DIFFERENT KITCHENS</p>
              <h2 className="font-display text-4xl text-gold">{concern.name}</h2>
              <p className="leading-relaxed text-muted">{concern.blurb}</p>
              <p className="border-l-2 border-gold pl-3 text-sm leading-relaxed text-fg">{concern.notFor}</p>
            </div>
            {shown.length === 0 ? (
              <p className="text-sm leading-relaxed text-muted">
                No {form === "all" ? "entries" : form} for this one. Try another form. Chronic disease does not get a tincture here.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {shown.map((remedy) => (
                  <RemedyCard key={remedy.id} remedy={remedy} />
                ))}
              </div>
            )}
          </section>
        );
      })}
      {result.herbs.length > 0 ? (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-3xl text-gold">In the pantry</h2>
          <div className="flex flex-col gap-2">
            {result.herbs.map((herb) => (
              <Link
                key={herb.id}
                to="/herbs/$id"
                params={{ id: herb.id }}
                className="rounded-2xl border border-line bg-surface px-4 py-3 text-fg no-underline hover:border-gold"
              >
                <span className="block font-medium">{herb.name}</span>
                <span className="text-sm text-muted">{herb.latin}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function RemedyCard({ remedy }: { remedy: Remedy }) {
  const tradition = traditionById(remedy.tradition);
  return (
    <article className="rounded-2xl border border-line bg-surface p-5">
      <p className="text-xs tracking-widest text-cyan">
        {formLabel(remedy.form).toUpperCase()} · {tradition.name.toUpperCase()}
      </p>
      <h3 className="mt-2 font-display text-3xl text-gold">{remedy.title}</h3>
      {remedy.pattern ? <p className="mt-2 text-xs tracking-wide text-gold">{remedy.pattern}</p> : null}
      <p className="mt-2 leading-relaxed text-fg">{remedy.summary}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{remedy.helps}</p>
      {remedy.badges.length > 0 ? (
        <ul className="mt-3 flex flex-wrap gap-2">
          {remedy.badges.map((badge) => (
            <li key={badge} className="rounded-full border border-line px-3 py-1 text-xs text-gold">
              {badge}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-sm text-muted">{remedy.minutes}</span>
        <Link
          to="/remedies/$id"
          params={{ id: remedy.id }}
          className="inline-flex min-h-11 items-center text-sm text-cyan no-underline"
        >
          Preparation
        </Link>
      </div>
    </article>
  );
}
