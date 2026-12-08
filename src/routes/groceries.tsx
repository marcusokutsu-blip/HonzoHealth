import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AIMS, isAim, readBasket, type BasketForm } from "@/lib/honzo/grocery";
import { aimLabel } from "@/lib/honzo/lookup";
import type { AimId } from "@/lib/honzo/types";
import { Disclaimer, Shell, btnPrimary } from "@/components/honzo/shell";

export const Route = createFileRoute("/groceries")({
  validateSearch: (search: Record<string, unknown>): { aim?: AimId } => ({
    aim: isAim(search.aim) && search.aim !== "round" ? search.aim : undefined,
  }),
  component: GroceriesPage,
});

const FORM_KICKER: Record<BasketForm, string> = {
  cart: "On the list",
  shake: "Shake",
  tea: "Tea",
  food: "Food",
  tincture: "Tincture",
};

function GroceriesPage() {
  const aim = Route.useSearch().aim ?? "round";
  const navigate = useNavigate();
  const [draft, setDraft] = useState("");
  const [submitted, setSubmitted] = useState("");
  const basket = submitted.trim() ? readBasket(submitted, aim) : null;

  return (
    <Shell>
      <div className="flex flex-col gap-6">
        <Disclaimer />
        <header className="flex flex-col gap-3">
          <p className="text-xs tracking-widest text-cyan">GROCERY</p>
          <h1 className="font-display text-5xl leading-tight text-gold">What is already in the cart?</h1>
          <p className="max-w-xl leading-relaxed text-muted">
            Paste a list. HonzoHealth suggests what to add, then a shake, a tea, a plate, and a tincture line. For gout, diabetes, arthritis, and blood pressure the tincture line is a refusal.
          </p>
        </header>
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(draft);
          }}
        >
          <label className="flex flex-col gap-2">
            <span className="text-sm text-muted">One item per line, or commas</span>
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              rows={6}
              placeholder={"chicken\nrice\nsoda\nyogurt"}
              className="min-h-36 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base leading-relaxed text-fg outline-none placeholder:text-muted focus:border-cyan"
            />
          </label>
          <fieldset className="flex flex-col gap-2">
            <legend className="text-sm text-muted">What should the adds be for?</legend>
            <div className="flex flex-wrap gap-2">
              {AIMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    void navigate({ to: "/groceries", search: { aim: item.id } });
                  }}
                  className={
                    item.id === aim
                      ? "inline-flex min-h-11 items-center rounded-full border border-gold bg-raise px-4 text-sm text-gold"
                      : "inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-fg hover:border-gold"
                  }
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="text-sm text-muted">{AIMS.find((item) => item.id === aim)?.detail}. {aimLabel(aim)}.</p>
          </fieldset>
          <button className={`${btnPrimary} self-start`} type="submit">
            Read the list
          </button>
        </form>
        {basket ? (
          <div className="flex flex-col gap-4">
            <section className="rounded-2xl border border-line bg-surface p-5">
              <h2 className="font-display text-3xl text-gold">Recognized</h2>
              <p className="mt-2 leading-relaxed text-fg">
                {basket.recognized.length > 0
                  ? basket.recognized.join(", ")
                  : "Nothing in the list matched the pantry dictionary yet. Suggestions below still stand."}
              </p>
              {basket.unknown.length > 0 ? (
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Left on the list, not used for matching: {basket.unknown.join(", ")}.
                </p>
              ) : null}
            </section>
            {basket.watches.map((watch) => (
              <p key={watch.item} className="rounded-2xl border border-gold bg-raise px-4 py-3 text-sm leading-relaxed text-fg">
                <span className="text-gold">{watch.item}. </span>
                {watch.note}
              </p>
            ))}
            {basket.pieces.map((piece) => (
              <article key={piece.form} className="rounded-2xl border border-line bg-surface p-5">
                <p className="text-xs tracking-widest text-cyan">{FORM_KICKER[piece.form].toUpperCase()}</p>
                <h2 className="mt-2 font-display text-3xl text-gold">{piece.title}</h2>
                <p className="mt-2 leading-relaxed text-fg">{piece.body}</p>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
                  {piece.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                {piece.boundary ? <p className="mt-3 text-sm text-gold">{piece.boundary}</p> : null}
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </Shell>
  );
}
