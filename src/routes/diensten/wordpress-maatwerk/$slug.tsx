import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Icon } from "@/components/Icon";
import { Qa } from "@/components/Qa";
import { FaqSchema } from "@/components/FaqSchema";
import { Reveal } from "@/components/Reveal";
import { AanvraagKort } from "@/components/AanvraagKort";
import { CTA_SCAN } from "@/lib/cta";
import { MAATWERK_PAD, maatwerkBySlug, maatwerkPad, type MaatwerkFunctie } from "@/lib/maatwerk";
import "@/styles/pages/dienst.css";

/**
 * Eén route voor alle maatwerkfuncties. De inhoud staat in
 * `src/lib/maatwerk.ts`. Een onbekende slug valt door naar de 404 van de root.
 */
export const Route = createFileRoute("/diensten/wordpress-maatwerk/$slug")({
  loader: ({ params }) => {
    if (!maatwerkBySlug(params.slug)) throw notFound();
    return null;
  },
  head: ({ params }) => {
    const f = maatwerkBySlug(params.slug);
    if (!f) return {};
    const url = `https://megaonline.io${maatwerkPad(f.slug)}`;
    return {
      meta: [
        { title: f.metaTitle },
        { name: "description", content: f.metaDescription },
        { property: "og:title", content: f.metaTitle },
        { property: "og:description", content: f.metaDescription },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: MaatwerkPagina,
});

function MaatwerkPagina() {
  const { slug } = Route.useParams();
  const f = maatwerkBySlug(slug);
  if (!f) return null;
  const gerelateerd = f.gerelateerd
    .map((s) => maatwerkBySlug(s))
    .filter((x): x is MaatwerkFunctie => Boolean(x));

  return (
    <main id="top" data-page={`maatwerk-${f.slug}`} data-dienst>
      <section
        className="section hero"
        id="scan"
        data-theme="dark"
        data-screen-label="Hero + formulier"
      >
        <div className="wrap">
          <div className="hero__grid">
            <div className="hero__copy">
              <Reveal as="div" className="crumb reveal">
                <Link to="/" hash="top">
                  Home
                </Link>
                <span className="sep">/</span>
                <Link to={MAATWERK_PAD}>WordPress maatwerk</Link>
                <span className="sep">/</span>
                <b>{f.naam}</b>
              </Reveal>
              <Reveal as="p" className="v2-eyebrow reveal">
                {f.eyebrow}
              </Reveal>
              <Reveal as="h1" className="display reveal" data-d="1">
                {f.h1[0]}
                <em>{f.h1[1]}</em>
              </Reveal>
              <Reveal as="p" className="lead hero__sub reveal" data-d="2">
                {f.lead}
              </Reveal>
              <Reveal as="ul" className="hero__ticks reveal" data-d="3">
                {f.ticks.map((t) => (
                  <li key={t}>
                    <Icon name="check" className="ck" />
                    <span>{t}</span>
                  </li>
                ))}
              </Reveal>
            </div>
            <AanvraagKort soort="scan" className="hero__form reveal" />
          </div>
        </div>
      </section>

      <section className="section" data-theme="light" data-screen-label="Het probleem">
        <div className="wrap">
          <Reveal as="div" className="v2-head reveal">
            <div className="shead">
              <span className="label">Waar het nu misgaat</span>
              <h2 className="h2">
                {f.probleemKop[0]}
                <em>{f.probleemKop[1]}</em>
              </h2>
            </div>
            <div className="v2-head__side">
              <p>{f.probleemIntro}</p>
            </div>
          </Reveal>
          <ul className="cw-problems">
            {f.problemen.map((x, i) => (
              <Reveal as="li" key={x.t} className="cw-problem reveal" data-d={String(i % 3)}>
                <h3>{x.t}</h3>
                <p>{x.p}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" data-theme="paper" data-screen-label="Functies">
        <div className="wrap">
          <Reveal as="div" className="v2-head reveal">
            <div className="shead">
              <span className="label">Wat we bouwen</span>
              <h2 className="h2">
                {f.functiesKop[0]}
                <em>{f.functiesKop[1]}</em>
              </h2>
            </div>
            <div className="v2-head__side">
              <p>{f.functiesIntro}</p>
            </div>
          </Reveal>
          <div
            className="featgrid"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))" }}
          >
            {f.functies.map((x, i) => (
              <Reveal as="div" key={x.t} className="feat reveal" data-d={String(i % 3)}>
                <span className="iconbox">
                  <Icon name={x.icon} />
                </span>
                <h4>{x.t}</h4>
                <p>{x.p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section"
        id="zo-werkt-het"
        data-theme="dark"
        data-screen-label="Zo werkt het"
      >
        <div className="wrap">
          <Reveal as="div" className="shead reveal">
            <span className="label">Zo werkt het</span>
            <h2 className="h2">
              {f.stappenKop[0]}
              <em>{f.stappenKop[1]}</em>
            </h2>
          </Reveal>
          <ol className="v2-steps v2-steps--4">
            {f.stappen.map((s, i) => (
              <Reveal as="li" key={s.t} className="v2-step reveal" data-d={String(i % 3)}>
                <span className="v2-step__no">0{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" data-theme="paper" data-screen-label="Voor wie">
        <div className="wrap">
          <div className="cw-duo">
            <Reveal as="div" className="cw-card reveal">
              <span className="cw-card__tag">Voor wie</span>
              <h2>{f.voorWieKop}</h2>
              <p>{f.voorWieTekst}</p>
              <Link className="tlink" to={MAATWERK_PAD}>
                Waarom maatwerk in plaats van plugins <span className="arr">&rarr;</span>
              </Link>
            </Reveal>
            <Reveal as="div" className="cw-card reveal" data-d="1">
              <ul className="cw-list">
                {f.voorWie.map((x) => (
                  <li key={x}>
                    <Icon name="check" className="ck" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="faq" data-theme="light" data-screen-label="FAQ">
        <div className="wrap cw-faq">
          <Reveal as="div" className="shead reveal">
            <span className="label">Veelgestelde vragen</span>
            <h2 className="h2">Wat je misschien nog wil weten</h2>
            <p className="cw-faq__mail">
              Staat je vraag er niet bij? Mail naar{" "}
              <a href="mailto:info@megaonline.io">info@megaonline.io</a>.
            </p>
          </Reveal>
          <FaqSchema>
            <div className="faq">
              {f.faq.map(({ q, a }) => (
                <Qa key={q} question={q} className="reveal">
                  {a}
                </Qa>
              ))}
            </div>
          </FaqSchema>
        </div>
      </section>

      <section
        className="section section--tight"
        data-theme="paper"
        data-screen-label="Meer maatwerk"
      >
        <div className="wrap">
          <Reveal as="div" className="shead reveal">
            <span className="label">Meer maatwerk</span>
            <h2 className="h2">Andere functies die we bouwen.</h2>
          </Reveal>
          <ul className="cw-problems">
            {gerelateerd.map((x, i) => (
              <Reveal as="li" key={x.slug} className="cw-problem reveal" data-d={String(i)}>
                <h3>
                  <Link to="/diensten/wordpress-maatwerk/$slug" params={{ slug: x.slug }}>
                    {x.naam}
                  </Link>
                </h3>
                <p>{x.kort}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal as="p" className="reveal" style={{ marginTop: "clamp(24px, 3vw, 36px)" }}>
            <Link className="tlink" to={MAATWERK_PAD}>
              Bekijk alle maatwerkfuncties <span className="arr">&rarr;</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section final" data-theme="dark" data-screen-label="Afsluitende CTA">
        <div className="wrap">
          <Reveal as="h2" className="display reveal">
            {f.eindKop}
          </Reveal>
          <Reveal as="p" className="lead reveal" data-d="1">
            {f.eindTekst}
          </Reveal>
          <Reveal as="a" className="btn btn-primary reveal" data-d="2" href="#scan">
            {CTA_SCAN}
          </Reveal>
        </div>
      </section>
    </main>
  );
}
