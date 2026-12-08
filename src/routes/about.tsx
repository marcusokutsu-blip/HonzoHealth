import { createFileRoute, Link } from "@tanstack/react-router";
import { TRADITIONS } from "@/lib/honzo/traditions";
import { Shell } from "@/components/honzo/shell";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <Shell>
      <article className="flex flex-col gap-6">
        <header>
          <p className="text-xs tracking-widest text-cyan">BOUNDARIES</p>
          <h1 className="font-display text-5xl text-gold">What HonzoHealth will not do</h1>
        </header>
        <p className="leading-relaxed text-fg">
          HonzoHealth is a field guide to published household traditions: teas, food, shakes, steams, gargles, baths, and a few tinctures. It is not a clinic, not a pharmacist, and not a substitute for emergency care or a prescription.
        </p>
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-3xl text-gold">The four forms</h2>
          <ul className="flex flex-col gap-3 text-sm leading-relaxed text-muted">
            <li>
              <span className="text-fg">Tea and cool drinks.</span> Cup scale. Steep, strain, stop.
            </li>
            <li>
              <span className="text-fg">Food.</span> Broth, oats, spice in a meal. If it only works as a capsule, it is not here.
            </li>
            <li>
              <span className="text-fg">Shakes.</span> Yogurt, fruit, oats, a spice. Unsweetened when blood sugar is the reason you opened the grocery page.
            </li>
            <li>
              <span className="text-fg">Tinctures.</span> Alcohol extracts of ginger, chamomile, or lemon balm are named so the form is not mysterious. There is no drop count, no ratio, and no schedule. Disease aims — joints, glucose, gout, blood pressure — get an explicit refusal instead of a bottle.
            </li>
          </ul>
        </section>
        <section>
          <h2 className="font-display text-3xl text-gold">Conditions</h2>
          <p className="mt-2 leading-relaxed text-muted">
            Searching arthritis, diabetes, gout, or blood pressure sends you to the grocery page. Those suggestions are foods people add beside clinical care. They do not alleviate the disease, change a dose, or replace a dietitian. Cinnamon is not offered as a glucose drug. Cherries are not a uric-acid drug. Turmeric in a shake is a spice.
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl text-gold">Who it is not for</h2>
          <p className="mt-2 leading-relaxed text-muted">
            Pregnancy, nursing, infants, and toddlers. Chest pain, trouble breathing, stroke signs, bleeding, overdose, and suicidal crisis — in the United States, call or text 988. Stimulant laxatives, essential oils to swallow, raw elderberry, licorice root, and concentrated “blood sugar drops” are left out on purpose.
          </p>
        </section>
        <section className="flex flex-col gap-4">
          <h2 className="font-display text-3xl text-gold">Traditions in the library</h2>
          <p className="leading-relaxed text-muted">
            Family-held, ceremonial, and practitioner formulas stay with the people who keep them. HonzoHealth only carries preparations that are already widely published as food and home kitchen practice.
          </p>
          {TRADITIONS.map((tradition) => (
            <div key={tradition.id} className="rounded-2xl border border-line bg-surface p-4">
              <h3 className="font-display text-2xl text-gold">{tradition.name}</h3>
              <p className="text-sm text-cyan">{tradition.place}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{tradition.blurb}</p>
            </div>
          ))}
        </section>
        <p className="text-sm leading-relaxed text-muted">
          The catalog ships with the app. Symptom words and grocery lists are not stored on a server.{" "}
          <Link to="/" className="text-cyan">
            Look something up
          </Link>{" "}
          or{" "}
          <Link to="/groceries" search={{ aim: "round" }} className="text-cyan">
            read a grocery list
          </Link>
          .
        </p>
      </article>
    </Shell>
  );
}
