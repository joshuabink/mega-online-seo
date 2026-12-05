import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/Icon";
import { Qa } from "@/components/Qa";
import { FaqSchema } from "@/components/FaqSchema";
import { Reveal } from "@/components/Reveal";
import { AanvraagKort } from "@/components/AanvraagKort";
import { CTA_SCAN } from "@/lib/cta";
import { MAATWERK } from "@/lib/maatwerk";
import "@/styles/pages/dienst.css";

const TITEL = "WordPress maatwerk: maatwerk website laten maken | MegaOnline.io";
const OMSCHRIJVING =
  "Laat een maatwerk website maken in WordPress, met functies die precies passen: een klantportaal, verhuursysteem, ledenportaal, configurator en meer. Op maat gebouwd in plaats van een stapel plugins.";
const URL = "https://megaonline.io/diensten/wordpress-maatwerk";

export const Route = createFileRoute("/diensten/wordpress-maatwerk/")({
  head: () => ({
    meta: [
      { title: TITEL },
      { name: "description", content: OMSCHRIJVING },
      { property: "og:title", content: TITEL },
      { property: "og:description", content: OMSCHRIJVING },
      { property: "og:url", content: URL },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: WordpressMaatwerk,
});

const PROBLEMEN = [
  {
    t: "Drie plugins voor één functie",
    p: "De ene plugin doet het bijna, dus komt er een tweede bij voor de rest. En een derde om die twee te laten samenwerken.",
  },
  {
    t: "Een trage website",
    p: "Elke plugin laadt eigen scripts en stijlen, ook op pagina’s waar je hem niet gebruikt.",
  },
  {
    t: "Licenties die oplopen",
    p: "Premium plugins rekenen per jaar. Met vijf of zes daarvan gaat het om een flink bedrag.",
  },
  {
    t: "Updates die iets laten breken",
    p: "Een update van de ene plugin botst met een andere. Dan werkt je formulier of checkout ineens niet meer.",
  },
  {
    t: "Een beheerscherm vol instellingen",
    p: "Tien tabbladen met opties die je nooit gebruikt, terwijl je zoekt naar die ene die je wel nodig hebt.",
  },
  {
    t: "Vast aan hoe de plugin werkt",
    p: "Je past je werkwijze aan de plugin aan, in plaats van andersom.",
  },
];

const STAPPEN = [
  {
    t: "Wat moet het doen",
    p: "We zetten samen op papier wat de functie moet kunnen, voor je klant en voor jou.",
  },
  {
    t: "Bouwen op een testomgeving",
    p: "We bouwen eerst los van je live website, in je eigen huisstijl.",
  },
  {
    t: "Testen met jouw gegevens",
    p: "Jij probeert het uit met echte producten, klanten of data. We passen aan tot het klopt.",
  },
  {
    t: "Live en in onderhoud",
    p: "De functie gaat live. Daarna houden we hem bij met nieuwe versies van WordPress.",
  },
];

const WAT_JE_KRIJGT = [
  "Alleen de functies die je echt gebruikt",
  "Gebouwd in je eigen huisstijl",
  "Beheer in WordPress, zonder ons nodig te hebben",
  "Geen jaarlijkse licenties per plugin",
  "Code die van jou is",
  "Koppelingen met je CRM, boekhouding of ERP waar dat kan",
];

const FAQ_ITEMS = [
  {
    q: "Wat is WordPress maatwerk?",
    a: "Functies die speciaal voor jouw website worden gebouwd, in plaats van een bestaande plugin die voor duizenden websites tegelijk is gemaakt. Denk aan een klantportaal, een verhuursysteem of een configurator die precies werkt zoals jouw bedrijf werkt.",
  },
  {
    q: "Wanneer kies je voor maatwerk en wanneer voor een plugin?",
    a: "Doet een bestaande plugin wat je nodig hebt, zonder omwegen en zonder dat je er drie nodig hebt, dan is dat vaak prima. Maatwerk loont als de functie belangrijk is voor je omzet, als je werkwijze afwijkt van de standaard of als je nu meerdere plugins aan elkaar knoopt.",
  },
  {
    q: "Kan maatwerk op mijn bestaande WordPress-website?",
    a: "Meestal wel. We bouwen de functie in je huidige website, zolang die technisch gezond is. Is dat niet zo, dan zie je dat in de gratis website scan en bespreken we wat slimmer is.",
  },
  {
    q: "Kan ik het daarna zelf beheren?",
    a: "Ja. Producten, prijzen, klanten, leden of auto’s beheer je zelf in WordPress. We maken de beheerschermen zo eenvoudig mogelijk, met alleen de velden die jij gebruikt.",
  },
  {
    q: "Wat kost WordPress maatwerk?",
    a: "Dat hangt af van de functie en van de koppelingen die erbij horen. Een overzichtspagina met filters is iets anders dan een portaal met inlog, betalen en een koppeling met je boekhouding. Na de gratis website scan weet je wat bij jou past en wat het kost.",
  },
];

function WordpressMaatwerk() {
  return (
    <main id="top" data-page="wordpress-maatwerk" data-dienst>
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
                <b>WordPress maatwerk</b>
              </Reveal>
              <Reveal as="p" className="v2-eyebrow reveal">
                WordPress maatwerk laten maken
              </Reveal>
              <Reveal as="h1" className="display reveal" data-d="1">
                Functies op maat, zonder een <em>stapel plugins.</em>
              </Reveal>
              <Reveal as="p" className="lead hero__sub reveal" data-d="2">
                Een klantportaal, een verhuursysteem of een voorraad die je zelf bijhoudt. Waar je
                normaal drie plugins voor nodig hebt, bouwen we één functie die precies doet wat
                jouw bedrijf nodig heeft.
              </Reveal>
              <Reveal as="ul" className="hero__ticks reveal" data-d="3">
                <li>
                  <Icon name="check" className="ck" />
                  <span>Gebouwd voor hoe jij werkt</span>
                </li>
                <li>
                  <Icon name="check" className="ck" />
                  <span>Snel, licht en in je eigen huisstijl</span>
                </li>
                <li>
                  <Icon name="check" className="ck" />
                  <span>Zelf te beheren in WordPress</span>
                </li>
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
              <span className="label">Waarom maatwerk</span>
              <h2 className="h2">
                Voor alles een plugin is niet altijd <em>slim.</em>
              </h2>
            </div>
            <div className="v2-head__side">
              <p>
                Voor bijna elke functie bestaat een plugin. Voor een contactformulier is dat prima.
                Maar voor de functie waar je omzet van afhangt, wil je niet afhankelijk zijn van
                iets dat net niet past.
              </p>
            </div>
          </Reveal>
          <ul className="cw-problems">
            {PROBLEMEN.map((x, i) => (
              <Reveal as="li" key={x.t} className="cw-problem reveal" data-d={String(i % 3)}>
                <h3>{x.t}</h3>
                <p>{x.p}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="functies" data-theme="paper" data-screen-label="Functies">
        <div className="wrap">
          <Reveal as="div" className="v2-head reveal">
            <div className="shead">
              <span className="label">Wat we bouwen</span>
              <h2 className="h2">
                Maatwerk voor de functie die je <em>omzet maakt.</em>
              </h2>
            </div>
            <div className="v2-head__side">
              <p>
                Dit bouwen we het vaakst. Staat jouw functie er niet bij? Vraag het gerust, de kans
                is groot dat we het kunnen maken.
              </p>
            </div>
          </Reveal>
          <div
            className="featgrid"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}
          >
            {MAATWERK.map((f, i) => (
              <Reveal as="div" key={f.slug} className="feat reveal" data-d={String(i % 3)}>
                <span className="iconbox">
                  <Icon name={f.icon} />
                </span>
                <h4>
                  <Link to="/diensten/wordpress-maatwerk/$slug" params={{ slug: f.slug }}>
                    {f.naam}
                  </Link>
                </h4>
                <p>{f.kort}</p>
              </Reveal>
            ))}
            <Reveal as="div" className="feat reveal" data-d="1">
              <span className="iconbox">
                <Icon name="calendar-check" />
              </span>
              <h4>
                <Link to="/diensten/online-boeken">Online boekingssysteem</Link>
              </h4>
              <p>
                Afspraken, tafels, tijdsloten en tickets met extra’s, ingebouwd op je eigen website.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        className="section"
        id="zo-werkt-het"
        data-theme="dark"
        data-screen-label="Werkwijze"
      >
        <div className="wrap">
          <Reveal as="div" className="shead reveal">
            <span className="label">Zo werken we</span>
            <h2 className="h2">
              Van idee tot werkende functie in <em>vier stappen.</em>
            </h2>
          </Reveal>
          <ol className="v2-steps v2-steps--4">
            {STAPPEN.map((s, i) => (
              <Reveal as="li" key={s.t} className="v2-step reveal" data-d={String(i % 3)}>
                <span className="v2-step__no">0{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" data-theme="paper" data-screen-label="Wat je krijgt">
        <div className="wrap">
          <div className="cw-duo">
            <Reveal as="div" className="cw-card reveal">
              <span className="cw-card__tag">Wat je krijgt</span>
              <h2>Een website die werkt zoals jouw bedrijf werkt.</h2>
              <p>
                We bouwen in WordPress, met eigen berichttypen en velden waar dat nodig is. Zo
                blijft de site licht en houd je zelf de controle over je inhoud.
              </p>
              <Link className="tlink" to="/diensten/wordpress-optimalisatie">
                Bestaande WordPress-site sneller maken <span className="arr">&rarr;</span>
              </Link>
            </Reveal>
            <Reveal as="div" className="cw-card reveal" data-d="1">
              <ul className="cw-list">
                {WAT_JE_KRIJGT.map((x) => (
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
              {FAQ_ITEMS.map(({ q, a }) => (
                <Qa key={q} question={q} className="reveal">
                  {a}
                </Qa>
              ))}
            </div>
          </FaqSchema>
        </div>
      </section>

      <section className="section final" data-theme="dark" data-screen-label="Afsluitende CTA">
        <div className="wrap">
          <Reveal as="h2" className="display reveal">
            Een functie die precies past bij je bedrijf.
          </Reveal>
          <Reveal as="p" className="lead reveal" data-d="1">
            Vraag een gratis website scan aan. We kijken naar je huidige website en de plugins die
            je gebruikt. We laten zien wat er beter op maat kan.
          </Reveal>
          <Reveal as="a" className="btn btn-primary reveal" data-d="2" href="#scan">
            {CTA_SCAN}
          </Reveal>
        </div>
      </section>
    </main>
  );
}
