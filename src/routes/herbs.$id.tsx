import { createFileRoute, Link } from "@tanstack/react-router";
import { formLabel } from "@/lib/honzo/forms";
import { herbById } from "@/lib/honzo/herbs";
import { remediesUsingHerb } from "@/lib/honzo/remedies";
import { traditionById } from "@/lib/honzo/traditions";
import { Shell, btnQuiet } from "@/components/honzo/shell";

export const Route = createFileRoute("/herbs/$id")({
  component: HerbPage,
});

function HerbPage() {
  const { id } = Route.useParams();
  const herb = herbById(id);

  if (!herb) {
    return (
      <Shell>
        <h1 className="font-display text-4xl text-gold">Not in the pantry</h1>
        <Link to="/herbs" className={`${btnQuiet} mt-4 no-underline`}>
          All herbs
        </Link>
      </Shell>
    );
  }

  const remedies = remediesUsingHerb(herb.id);

  return (
    <Shell>
      <article className="flex flex-col gap-5">
        <Link to="/herbs" className="text-sm text-cyan no-underline">
          All herbs
        </Link>
        <p className="text-xs tracking-widest text-cyan">{herb.kind === "food" ? "FOOD" : "PLANT"}</p>
        <h1 className="font-display text-5xl leading-tight text-gold">{herb.name}</h1>
        <p className="text-muted">{herb.latin}</p>
        <p className="leading-relaxed">{herb.summary}</p>
        <p className="text-sm leading-relaxed text-muted">
          Also called {herb.aka.join(", ")}. Part used: {herb.part}.
        </p>
        <div className="flex flex-wrap gap-2">
          {herb.traditions.map((traditionId) => (
            <Link
              key={traditionId}
              to="/herbs"
              search={traditionId ? { tradition: traditionId } : {}}
              className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-fg no-underline hover:border-gold"
            >
              {traditionById(traditionId).name}
            </Link>
          ))}
        </div>
        <section>
          <h2 className="font-display text-3xl text-gold">Compounds worth knowing</h2>
          <ul className="mt-3 flex flex-col gap-3">
            {herb.compounds.map((compound) => (
              <li key={compound.name} className="rounded-2xl border border-line bg-surface p-4">
                <span className="text-gold">{compound.name}</span>
                <p className="mt-1 text-sm leading-relaxed text-muted">{compound.note}</p>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-display text-3xl text-gold">How it shows up here</h2>
          <p className="mt-2 leading-relaxed text-fg">{herb.howItShowsUp}</p>
        </section>
        <section>
          <h2 className="font-display text-3xl text-gold">Limits</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {herb.cautions.map((caution) => (
              <li key={caution}>{caution}</li>
            ))}
          </ul>
        </section>
        {remedies.length > 0 ? (
          <section className="flex flex-col gap-2">
            <h2 className="font-display text-3xl text-gold">Preparations</h2>
            {remedies.map((remedy) => (
              <Link
                key={remedy.id}
                to="/remedies/$id"
                params={{ id: remedy.id }}
                className="rounded-2xl border border-line bg-surface px-4 py-3 no-underline hover:border-gold"
              >
                <span className="text-xs tracking-widest text-cyan">{formLabel(remedy.form).toUpperCase()}</span>
                <span className="mt-1 block text-fg">{remedy.title}</span>
              </Link>
            ))}
          </section>
        ) : (
          <p className="text-sm text-muted">Used as a grocery add more often than as a numbered recipe.</p>
        )}
      </article>
    </Shell>
  );
}
