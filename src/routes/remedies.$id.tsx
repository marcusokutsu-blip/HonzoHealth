import { createFileRoute, Link } from "@tanstack/react-router";
import { concernById } from "@/lib/honzo/concerns";
import { formLabel } from "@/lib/honzo/forms";
import { herbById } from "@/lib/honzo/herbs";
import { remedyById } from "@/lib/honzo/remedies";
import { traditionById } from "@/lib/honzo/traditions";
import { Shell, btnQuiet } from "@/components/honzo/shell";

export const Route = createFileRoute("/remedies/$id")({
  component: RemedyPage,
});

function RemedyPage() {
  const { id } = Route.useParams();
  const remedy = remedyById(id);

  if (!remedy) {
    return (
      <Shell>
        <h1 className="font-display text-4xl text-gold">That preparation is not in the catalog</h1>
        <Link to="/" className={`${btnQuiet} mt-4 no-underline`}>
          Back to lookup
        </Link>
      </Shell>
    );
  }

  const tradition = traditionById(remedy.tradition);

  return (
    <Shell>
      <article className="flex flex-col gap-5">
        <Link to="/" className="text-sm text-cyan no-underline">
          Back
        </Link>
        <p className="text-xs tracking-widest text-cyan">
          {formLabel(remedy.form).toUpperCase()} · {tradition.name.toUpperCase()} · {remedy.minutes.toUpperCase()}
        </p>
        <h1 className="font-display text-5xl leading-tight text-gold">{remedy.title}</h1>
        {remedy.pattern ? (
          <p className="text-sm leading-relaxed text-gold">
            {remedy.pattern}. Pattern words are a sorting habit from food therapy. They are not a diagnosis and not a prescription.
          </p>
        ) : null}
        <p className="text-lg leading-relaxed text-fg">{remedy.summary}</p>
        <p className="leading-relaxed text-muted">{remedy.helps}</p>
        {remedy.form === "tincture" ? (
          <p className="rounded-2xl border border-gold bg-raise px-4 py-3 text-sm leading-relaxed text-fg">
            This is an alcohol extract. HonzoHealth does not publish a drop dose, a ratio, or a schedule. Pregnancy, children, liver disease, and anyone who does not drink alcohol should stay with the tea.
          </p>
        ) : null}
        <section>
          <h2 className="font-display text-3xl text-gold">How to make it</h2>
          <ol className="mt-3 list-decimal space-y-3 pl-5 leading-relaxed">
            {remedy.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
        {remedy.herbs.length > 0 ? (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-3xl text-gold">What is in it</h2>
          {remedy.herbs.map((item) => {
            const herb = herbById(item.id);
            if (!herb) return null;
            return (
              <Link
                key={item.id}
                to="/herbs/$id"
                params={{ id: herb.id }}
                className="rounded-2xl border border-line bg-surface p-4 no-underline"
              >
                <span className="block text-fg">
                  {herb.name}{" "}
                  <span className="text-muted">· {item.role}</span>
                </span>
                <span className="mt-1 block text-sm text-gold">{item.amount}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted">
                  {herb.compounds.map((compound) => compound.name).join(", ")}
                </span>
              </Link>
            );
          })}
        </section>
        ) : null}
        <section>
          <h2 className="font-display text-3xl text-gold">Limits</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg">
            {remedy.badges.map((badge) => (
              <li key={badge}>{badge}</li>
            ))}
            {remedy.cautions.map((caution) => (
              <li key={caution}>{caution}</li>
            ))}
          </ul>
        </section>
        <p className="text-sm leading-relaxed text-muted">{remedy.note}</p>
        <p className="text-sm text-muted">{tradition.blurb}</p>
        <div className="flex flex-wrap gap-2">
          {remedy.concerns.map((id) => {
            const concern = concernById(id);
            if (!concern) return null;
            return (
              <Link
                key={id}
                to="/"
                search={{ q: concern.aliases[0] ?? concern.name, form: "all" }}
                className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-fg no-underline hover:border-gold"
              >
                {concern.name}
              </Link>
            );
          })}
        </div>
      </article>
    </Shell>
  );
}
