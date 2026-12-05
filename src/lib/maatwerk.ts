/**
 * WordPress maatwerk: de overzichtspagina en één pagina per functie.
 *
 * De overzichtspagina (`/diensten/wordpress-maatwerk`) en de functiepagina's
 * (`/diensten/wordpress-maatwerk/$slug`) lezen allebei uit deze lijst. Het
 * kruimelpad en de Service-markup in `src/lib/schema.ts` ook. Een nieuwe
 * functie toevoegen is dus: een item hieronder, plus de URL in
 * `public/sitemap.xml`.
 *
 * Elke functie mikt op een eigen zoekterm. Laat de `metaTitle` daarom op die
 * term beginnen en maak geen tweede pagina voor een term die hier of elders
 * al een pagina heeft. Een algemeen boekingssysteem staat bijvoorbeeld al op
 * `/diensten/online-boeken`.
 */

export type MaatwerkKaart = { t: string; p: string };
export type MaatwerkFeature = { icon: string; t: string; p: string };
export type MaatwerkFaq = { q: string; a: string };

export type MaatwerkFunctie = {
  slug: string;
  /** Naam in menu, kruimelpad en kaarten. */
  naam: string;
  icon: string;
  /** Eén zin voor de kaart op de overzichtspagina. */
  kort: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  eyebrow: string;
  /** De kop in twee delen: het tweede deel wordt accentkleur. */
  h1: [string, string];
  lead: string;
  ticks: [string, string, string];
  probleemKop: [string, string];
  probleemIntro: string;
  problemen: MaatwerkKaart[];
  functiesKop: [string, string];
  functiesIntro: string;
  functies: MaatwerkFeature[];
  stappenKop: [string, string];
  stappen: MaatwerkKaart[];
  voorWieKop: string;
  voorWieTekst: string;
  voorWie: string[];
  faq: MaatwerkFaq[];
  gerelateerd: string[];
  eindKop: string;
  eindTekst: string;
};

export const MAATWERK_PAD = "/diensten/wordpress-maatwerk";

export const MAATWERK: MaatwerkFunctie[] = [
  {
    slug: "klantportaal",
    naam: "Klantportaal",
    icon: "layout-dashboard",
    kort: "Klanten loggen in en zien hun documenten, offertes, facturen en de status van hun project.",
    metaTitle: "Klantportaal laten maken in WordPress | MegaOnline.io",
    metaDescription:
      "Laat een klantportaal maken op je eigen website. Klanten loggen in en vinden hun documenten, offertes, facturen en projectstatus op één plek. Op maat gebouwd in WordPress.",
    serviceType: "Klantportaal op maat in WordPress",
    eyebrow: "Klantportaal laten maken",
    h1: ["Een klantportaal waar klanten alles ", "zelf vinden."],
    lead: "Geen mailtjes meer met de vraag of je die offerte nog een keer kunt sturen. In een klantportaal op je eigen website logt een klant in en ziet hij zijn documenten, afspraken en de stand van zaken.",
    ticks: [
      "Op je eigen website, in je eigen huisstijl",
      "Elke klant ziet alleen zijn eigen gegevens",
      "Jij beheert alles vanuit WordPress",
    ],
    probleemKop: ["Elke vraag van een klant kost je ", "tijd."],
    probleemIntro:
      "Klanten willen weten waar ze aan toe zijn. Staat die informatie verspreid over mail, WeTransfer en losse pdf's, dan vragen ze het gewoon aan jou.",
    problemen: [
      {
        t: "Bestanden kwijt in de mail",
        p: "Een klant zoekt een offerte van drie maanden geleden en vraagt of je hem nog een keer stuurt.",
      },
      {
        t: "Geen zicht op de status",
        p: "Hoe ver is het project? Zonder overzicht belt de klant. Hoe dichter de deadline, hoe vaker.",
      },
      {
        t: "Losse tools voor alles",
        p: "Een tool voor bestanden, een voor facturen en een voor afspraken. De klant moet overal apart inloggen.",
      },
    ],
    functiesKop: ["Wat er in je klantportaal ", "kan."],
    functiesIntro:
      "Je kiest de onderdelen die passen bij hoe je met klanten werkt. Wij bouwen ze in en richten de rechten in.",
    functies: [
      {
        icon: "user-check",
        t: "Eigen inlog per klant",
        p: "Elke klant logt veilig in en ziet alleen wat bij hem hoort.",
      },
      {
        icon: "files",
        t: "Documenten en bestanden",
        p: "Offertes, contracten en opleveringen staan per klant klaar om te downloaden.",
      },
      {
        icon: "activity",
        t: "Projectstatus",
        p: "Een tijdlijn of fasebalk laat zien waar het project staat en wat de volgende stap is.",
      },
      {
        icon: "receipt",
        t: "Facturen en betalingen",
        p: "Openstaande facturen bekijken en direct betalen, gekoppeld aan je boekhouding als dat kan.",
      },
      {
        icon: "upload-cloud",
        t: "Bestanden aanleveren",
        p: "De klant uploadt zelf foto's, teksten of documenten. Jij krijgt een melding.",
      },
      {
        icon: "message-square-text",
        t: "Berichten en notities",
        p: "Vragen en afspraken per klant op één plek, in plaats van verspreid over je mailbox.",
      },
    ],
    stappenKop: ["Zo werkt het voor je ", "klant."],
    stappen: [
      {
        t: "Uitnodiging ontvangen",
        p: "Je zet een klant in WordPress. Hij krijgt een mail om zijn wachtwoord in te stellen.",
      },
      {
        t: "Inloggen op je website",
        p: "Via een knop in het menu komt hij in zijn eigen omgeving, ook op zijn telefoon.",
      },
      {
        t: "Alles op één plek",
        p: "Documenten, status, facturen en berichten staan overzichtelijk bij elkaar.",
      },
      {
        t: "Een seintje bij nieuws",
        p: "Staat er iets nieuws klaar, dan krijgt de klant automatisch een mail.",
      },
    ],
    voorWieKop: "Voor wie een klantportaal werkt.",
    voorWieTekst:
      "Een klantportaal loont als je per klant documenten, afspraken of een project bijhoudt. Bijvoorbeeld:",
    voorWie: [
      "Bureaus en adviseurs met lopende projecten",
      "Aannemers en installateurs met opleveringen",
      "Administratie- en boekhoudkantoren",
      "Vastgoedbeheerders met huurders",
      "Fotografen en makers die bestanden opleveren",
      "Zakelijke dienstverleners met contracten per klant",
    ],
    faq: [
      {
        q: "Wat is een klantportaal?",
        a: "Een afgeschermd deel van je website waar een klant inlogt. Daar vindt hij alles wat bij hem hoort, zoals documenten, facturen en de status van zijn project. Hij hoeft het niet meer per mail aan je te vragen.",
      },
      {
        q: "Waarom maatwerk en geen standaard portaalplugin?",
        a: "Een standaardplugin bepaalt hoe je portaal eruitziet en wat erin kan. Vaak heb je er twee of drie nodig om alles te dekken. Op maat bouwen we alleen wat jij gebruikt, in je eigen huisstijl en zonder overbodige instellingen.",
      },
      {
        q: "Is een klantportaal veilig?",
        a: "Ja. Elke klant heeft een eigen account en ziet alleen zijn eigen gegevens. Bestanden staan afgeschermd, dus een link delen werkt niet voor iemand die niet is ingelogd. De site draait op een beveiligde verbinding.",
      },
      {
        q: "Kan het klantportaal koppelen met mijn CRM of boekhouding?",
        a: "Vaak wel. Heeft je systeem een koppeling of API, dan halen we gegevens zoals facturen of klantinformatie daaruit op. Zo hoef je niets dubbel bij te houden.",
      },
      {
        q: "Wat kost een klantportaal laten maken?",
        a: "Dat hangt af van wat erin moet. Alleen documenten delen is eenvoudiger dan een portaal met betalingen en een koppeling met je boekhouding. Na de gratis website scan weet je wat bij jou past en wat het kost.",
      },
    ],
    gerelateerd: ["ledenportaal", "b2b-portaal", "wordpress-plugin-laten-maken"],
    eindKop: "Minder vragen in je mailbox, meer overzicht voor je klant.",
    eindTekst:
      "Vraag een gratis website scan aan. We kijken naar je huidige website en laten zien hoe een klantportaal er bij jou uit kan zien.",
  },
  {
    slug: "ledenportaal",
    naam: "Ledenportaal",
    icon: "users",
    kort: "Leden loggen in, beheren hun gegevens en vinden nieuws, documenten en activiteiten.",
    metaTitle: "Ledenportaal laten maken voor je vereniging | MegaOnline.io",
    metaDescription:
      "Een ledenportaal op je eigen website, met ledenadministratie erachter. Leden beheren zelf hun gegevens, betalen contributie en vinden alles wat alleen voor leden is.",
    serviceType: "Ledenportaal en ledenadministratie op maat",
    eyebrow: "Ledenportaal en ledenadministratie",
    h1: ["Een ledenportaal dat je leden ", "echt gebruiken."],
    lead: "Leden die zelf hun adres wijzigen, contributie betalen en zich aanmelden voor activiteiten. Met een ledenportaal op je eigen website houd je de ledenadministratie bij zonder Excel-lijsten en losse formulieren.",
    ticks: [
      "Leden beheren zelf hun gegevens",
      "Afgeschermde pagina's alleen voor leden",
      "Ledenlijst en export voor het bestuur",
    ],
    probleemKop: ["De ledenadministratie zit nu in ", "losse lijstjes."],
    probleemIntro:
      "Bij veel verenigingen en organisaties zit de ledenadministratie in een spreadsheet die één persoon bijhoudt. Elke wijziging loopt via die ene persoon.",
    problemen: [
      {
        t: "Alles via de secretaris",
        p: "Een nieuw adres, een opzegging of een vraag over contributie: het komt allemaal bij één persoon terecht.",
      },
      {
        t: "Verouderde gegevens",
        p: "Mailadressen kloppen niet meer en niemand weet wie zijn contributie al heeft betaald.",
      },
      {
        t: "Ledeninformatie voor iedereen zichtbaar",
        p: "Notulen en documenten staan open op de website, of worden juist rondgemaild omdat er geen afgeschermde plek is.",
      },
    ],
    functiesKop: ["Wat er in je ledenportaal ", "kan."],
    functiesIntro:
      "We bouwen het ledenportaal rond hoe jouw vereniging of organisatie werkt. Geen standaardpakket met tien tabbladen die niemand gebruikt.",
    functies: [
      {
        icon: "user-plus",
        t: "Online lid worden",
        p: "Een aanmeldformulier dat direct een lid aanmaakt, met de gegevens die jij nodig hebt.",
      },
      {
        icon: "user-check",
        t: "Eigen profiel",
        p: "Leden wijzigen zelf hun adres, telefoonnummer en voorkeuren.",
      },
      {
        icon: "credit-card",
        t: "Contributie betalen",
        p: "Online betalen of automatische incasso via een betaalprovider, met een overzicht wie heeft betaald.",
      },
      {
        icon: "shield",
        t: "Pagina's alleen voor leden",
        p: "Nieuws, notulen, documenten en foto's die alleen ingelogde leden zien.",
      },
      {
        icon: "calendar-plus",
        t: "Aanmelden voor activiteiten",
        p: "Leden schrijven zich in voor trainingen, vergaderingen of uitjes, met een maximum aantal plekken.",
      },
      {
        icon: "file-spreadsheet",
        t: "Ledenlijst en export",
        p: "Het bestuur ziet de actuele ledenlijst en exporteert die met één klik.",
      },
    ],
    stappenKop: ["Zo werkt het voor een ", "lid."],
    stappen: [
      {
        t: "Aanmelden",
        p: "Een nieuw lid vult het formulier in en betaalt meteen de eerste contributie.",
      },
      {
        t: "Inloggen",
        p: "Met zijn eigen account komt hij in het ledenportaal, ook op zijn telefoon.",
      },
      {
        t: "Zelf regelen",
        p: "Gegevens wijzigen, aanmelden voor een activiteit of een document opzoeken.",
      },
      {
        t: "Automatisch bericht",
        p: "Bij een nieuwe activiteit of een betaalherinnering krijgt het lid vanzelf een mail.",
      },
    ],
    voorWieKop: "Voor wie een ledenportaal werkt.",
    voorWieTekst:
      "Een ledenportaal is handig voor elke organisatie met leden, donateurs of deelnemers die terugkomen. Bijvoorbeeld:",
    voorWie: [
      "Sportverenigingen en clubs",
      "Kerken en geloofsgemeenschappen",
      "Brancheverenigingen en netwerken",
      "Stichtingen met vaste donateurs",
      "Studentenverenigingen",
      "Muziek- en hobbyverenigingen",
    ],
    faq: [
      {
        q: "Wat is het verschil tussen een ledenportaal en ledenadministratie?",
        a: "De ledenadministratie is de lijst met leden en hun gegevens. Het ledenportaal is de plek op je website waar leden zelf inloggen en die gegevens bijhouden. Wij bouwen ze als één geheel, zodat de administratie altijd klopt met wat leden invullen.",
      },
      {
        q: "Kunnen we onze huidige ledenlijst overzetten?",
        a: "Ja. Een lijst uit Excel of een ander systeem zetten we over. Leden krijgen daarna een uitnodiging om hun account te activeren.",
      },
      {
        q: "Kan contributie automatisch worden geïncasseerd?",
        a: "Ja, via een betaalprovider die automatische incasso ondersteunt. Leden geven één keer toestemming en de contributie wordt daarna vanzelf afgeschreven.",
      },
      {
        q: "Is het ledenportaal AVG-proof?",
        a: "We bouwen het zo dat leden alleen hun eigen gegevens zien en dat het bestuur alleen ziet wat het nodig heeft. Wat je verder vastlegt en hoe lang, spreken we samen af en zet je in je privacyverklaring.",
      },
      {
        q: "Wat kost een ledenportaal laten maken?",
        a: "Dat hangt af van het aantal functies. Alleen inloggen en afgeschermde pagina's is eenvoudiger dan contributie-incasso met inschrijvingen voor activiteiten. Na de gratis website scan weet je wat bij jou past en wat het kost.",
      },
    ],
    gerelateerd: ["klantportaal", "inschrijfformulier", "online-cursusplatform"],
    eindKop: "Een ledenadministratie die zichzelf bijhoudt.",
    eindTekst:
      "Vraag een gratis website scan aan. We kijken naar je huidige website en laten zien hoe een ledenportaal er bij jullie uit kan zien.",
  },
  {
    slug: "b2b-portaal",
    naam: "B2B-portaal",
    icon: "building-2",
    kort: "Zakelijke klanten bestellen online, met eigen prijzen, eigen assortiment en op rekening.",
    metaTitle: "B2B-portaal of B2B-webshop laten maken | MegaOnline.io",
    metaDescription:
      "Een B2B-portaal of B2B-webshop waarin zakelijke klanten inloggen en bestellen tegen hun eigen prijzen. Met bestellen op rekening, snel nabestellen en een koppeling met je systemen.",
    serviceType: "B2B-portaal en B2B-webshop op maat",
    eyebrow: "B2B-portaal en B2B-webshop",
    h1: ["Een B2B-portaal waar klanten ", "zelf bestellen."],
    lead: "Je zakelijke klanten bestellen nu per mail, telefoon of WhatsApp. Met een B2B-portaal loggen ze in, zien ze hun eigen prijzen en bestellen ze wanneer het hen uitkomt. Jij krijgt een bestelling die klopt.",
    ticks: [
      "Eigen prijzen en assortiment per klant",
      "Bestellen op rekening",
      "Snel nabestellen van eerdere orders",
    ],
    probleemKop: ["Bestellingen komen binnen via ", "elk kanaal."],
    probleemIntro:
      "Zakelijke klanten willen snel bestellen, zonder te bellen of een prijslijst te zoeken. Een gewone webshop is daar niet op ingericht.",
    problemen: [
      {
        t: "Bestellingen overtypen",
        p: "Elke mail of elk telefoontje moet iemand handmatig invoeren. Daar sluipen fouten in.",
      },
      {
        t: "Prijzen verschillen per klant",
        p: "Elke klant heeft eigen afspraken. Die staan in een hoofd of een spreadsheet, niet op je website.",
      },
      {
        t: "Steeds dezelfde bestelling",
        p: "Vaste klanten bestellen vaak hetzelfde, maar moeten het elke keer opnieuw doorgeven.",
      },
    ],
    functiesKop: ["Wat er in je B2B-portaal ", "kan."],
    functiesIntro:
      "We bouwen het portaal op WordPress, als het past met WooCommerce eronder. Daarbij voegen we toe wat zakelijk bestellen nodig heeft.",
    functies: [
      {
        icon: "user-check",
        t: "Inloggen per bedrijf",
        p: "Prijzen en voorraad zijn pas zichtbaar na inloggen. Een bedrijf kan meerdere gebruikers hebben.",
      },
      {
        icon: "tag",
        t: "Prijzen per klant",
        p: "Staffelkortingen, klantgroepen of afgesproken prijzen per product.",
      },
      {
        icon: "repeat",
        t: "Snel nabestellen",
        p: "Een eerdere bestelling met één klik opnieuw plaatsen, of een vaste bestellijst bewaren.",
      },
      {
        icon: "receipt",
        t: "Bestellen op rekening",
        p: "Klanten betalen op factuur. Je kunt een kredietlimiet per klant instellen.",
      },
      {
        icon: "list-checks",
        t: "Snel bestelformulier",
        p: "Artikelnummers invoeren of een lijst uploaden, in plaats van door een webshop te klikken.",
      },
      {
        icon: "plug",
        t: "Koppeling met je systemen",
        p: "Bestellingen gaan rechtstreeks naar je ERP of boekhouding, als dat systeem een koppeling heeft.",
      },
    ],
    stappenKop: ["Zo bestelt een zakelijke ", "klant."],
    stappen: [
      {
        t: "Account aanvragen",
        p: "Een nieuwe klant vraagt een account aan. Jij keurt hem goed en koppelt een prijsafspraak.",
      },
      { t: "Inloggen en zoeken", p: "De klant ziet zijn eigen assortiment en zijn eigen prijzen." },
      {
        t: "Bestellen",
        p: "Via het snelle bestelformulier of met één klik op een eerdere bestelling.",
      },
      {
        t: "Verwerkt zonder overtypen",
        p: "De order staat direct in je systeem. De klant krijgt een bevestiging.",
      },
    ],
    voorWieKop: "Voor wie een B2B-portaal werkt.",
    voorWieTekst:
      "Een B2B-portaal loont als je terugkerende zakelijke klanten hebt die regelmatig bestellen. Bijvoorbeeld:",
    voorWie: [
      "Groothandels en distributeurs",
      "Producenten die aan winkels leveren",
      "Leveranciers van horeca en kantoren",
      "Technische groothandels",
      "Importeurs met een dealernetwerk",
      "Bedrijven die onderdelen of verbruiksartikelen leveren",
    ],
    faq: [
      {
        q: "Wat is het verschil tussen een B2B-portaal en een B2B-webshop?",
        a: "In de praktijk gebruiken mensen beide woorden voor hetzelfde: een afgeschermde webshop voor zakelijke klanten. Het verschil met een gewone webshop zit in inloggen, prijzen per klant en bestellen op rekening.",
      },
      {
        q: "Kan ik een B2B-portaal naast mijn gewone webshop hebben?",
        a: "Ja. Particulieren zien dan de gewone webshop. Zakelijke klanten loggen in en zien hun eigen prijzen en voorwaarden. Het assortiment beheer je op één plek.",
      },
      {
        q: "Koppelt het B2B-portaal met mijn ERP of boekhouding?",
        a: "Vaak wel. Biedt je systeem een koppeling of API, dan sturen we bestellingen erheen en halen we voorraad en prijzen eruit op. Wat er bij jouw systeem kan, zoeken we vooraf uit.",
      },
      {
        q: "Waarom maatwerk en niet een kant-en-klaar B2B-platform?",
        a: "Een los platform is vaak een abonnement per maand, met een vaste werkwijze en een aparte omgeving naast je website. Op maat in WordPress houd je alles op je eigen website, in je eigen huisstijl, met alleen de functies die je gebruikt.",
      },
      {
        q: "Wat kost een B2B-portaal laten maken?",
        a: "Dat hangt af van het aantal producten, de prijsregels en de koppelingen. Na de gratis website scan weet je wat bij jou past en wat het kost.",
      },
    ],
    gerelateerd: ["klantportaal", "productconfigurator", "winkelzoeker"],
    eindKop: "Bestellingen die binnenkomen zoals jij ze wilt.",
    eindTekst:
      "Vraag een gratis website scan aan. We kijken naar je huidige website en laten zien hoe een B2B-portaal er bij jou uit kan zien.",
  },
  {
    slug: "inschrijfformulier",
    naam: "Inschrijfformulier en inschrijfsysteem",
    icon: "clipboard-list",
    kort: "Inschrijven voor cursussen, events of intakes, met betalen, maximum aantal plekken en een wachtlijst.",
    metaTitle: "Inschrijfformulier en inschrijfsysteem op je website | MegaOnline.io",
    metaDescription:
      "Een inschrijfformulier of aanmeldformulier op je website dat meer doet dan mailen. Met betalen, een maximum aantal plekken, een wachtlijst en een overzicht van alle inschrijvingen.",
    serviceType: "Inschrijfsysteem en aanmeldformulieren op maat",
    eyebrow: "Inschrijfformulier en inschrijfsysteem",
    h1: ["Een inschrijfformulier dat het werk ", "voor je doet."],
    lead: "Een simpel formulier stuurt een mail en daar houdt het op. Een inschrijfsysteem houdt bij hoeveel plekken er nog zijn, laat deelnemers betalen, zet ze op een wachtlijst als het vol is en geeft jou één overzicht.",
    ticks: [
      "Maximum aantal plekken en een wachtlijst",
      "Direct betalen bij inschrijven",
      "Alle inschrijvingen in één overzicht",
    ],
    probleemKop: ["Inschrijvingen bijhouden is nu ", "handwerk."],
    probleemIntro:
      "Met een los formulier krijg je een mail per inschrijving. Daarna begint het echte werk: tellen, bevestigen, betalingen nalopen.",
    problemen: [
      {
        t: "Te veel of te weinig plekken",
        p: "Het formulier weet niet hoeveel plekken er zijn. Je moet zelf bijhouden wanneer het vol is.",
      },
      {
        t: "Betalingen nalopen",
        p: "Deelnemers schrijven zich in maar betalen later, of helemaal niet. Jij stuurt de herinneringen.",
      },
      {
        t: "Mails overzetten in een lijst",
        p: "Elke inschrijving typ je over in een spreadsheet om een deelnemerslijst te maken.",
      },
    ],
    functiesKop: ["Wat je inschrijfsysteem ", "regelt."],
    functiesIntro:
      "We bouwen het formulier met precies de vragen die jij nodig hebt en zetten er de logica achter die je nu met de hand doet.",
    functies: [
      {
        icon: "list-ordered",
        t: "Formulier in stappen",
        p: "Lange formulieren in korte stappen, met alleen de vragen die voor die deelnemer gelden.",
      },
      {
        icon: "users",
        t: "Maximum aantal plekken",
        p: "Per cursus, datum of groep. Is het vol, dan sluit de inschrijving vanzelf.",
      },
      {
        icon: "hourglass",
        t: "Wachtlijst",
        p: "Komt er een plek vrij, dan krijgt de eerste op de wachtlijst automatisch bericht.",
      },
      {
        icon: "credit-card",
        t: "Betalen bij inschrijven",
        p: "Direct betalen of een aanbetaling via een betaalprovider. Pas na betaling staat de plek vast.",
      },
      {
        icon: "mail",
        t: "Bevestiging en herinnering",
        p: "Een bevestiging met de details en een herinnering vlak voor de start.",
      },
      {
        icon: "file-spreadsheet",
        t: "Deelnemerslijst",
        p: "Alle inschrijvingen per datum in WordPress, met export naar Excel.",
      },
    ],
    stappenKop: ["Zo schrijft iemand zich ", "in."],
    stappen: [
      {
        t: "Kiezen",
        p: "De deelnemer kiest een cursus, datum of activiteit en ziet hoeveel plekken er nog zijn.",
      },
      {
        t: "Gegevens invullen",
        p: "Een kort formulier met alleen de vragen die voor deze inschrijving nodig zijn.",
      },
      { t: "Betalen", p: "Als je dat wilt, direct betalen. Daarna staat de plek vast." },
      {
        t: "Bevestiging",
        p: "Meteen een mail met alle details. Jij ziet de inschrijving in je overzicht.",
      },
    ],
    voorWieKop: "Voor wie een inschrijfsysteem werkt.",
    voorWieTekst:
      "Een inschrijfsysteem is handig voor iedereen met beperkte plekken of terugkerende inschrijvingen. Bijvoorbeeld:",
    voorWie: [
      "Opleiders en trainingsbureaus",
      "Sportclubs met kampen en clinics",
      "Organisatoren van workshops en events",
      "Zorgverleners met intakes",
      "Kinderopvang en buitenschoolse activiteiten",
      "Kerken en verenigingen met activiteiten",
    ],
    faq: [
      {
        q: "Wat is het verschil tussen een inschrijfformulier en een inschrijfsysteem?",
        a: "Een inschrijfformulier verzamelt gegevens en stuurt een mail. Een inschrijfsysteem doet daarna ook de rest: plekken tellen, betalingen verwerken, een wachtlijst bijhouden en een deelnemerslijst maken.",
      },
      {
        q: "Kan ik zelf nieuwe cursussen of data toevoegen?",
        a: "Ja. Je voegt in WordPress een nieuwe cursus of datum toe met het aantal plekken en de prijs. Het formulier op je website past zich daarop aan.",
      },
      {
        q: "Kunnen deelnemers zich ook weer afmelden?",
        a: "Ja, als je dat wilt. In de bevestiging staat dan een link om af te melden, binnen de termijn die jij instelt. De plek gaat daarna naar de wachtlijst.",
      },
      {
        q: "Kan ik ook een groep in één keer inschrijven?",
        a: "Ja. We kunnen het formulier zo bouwen dat één persoon meerdere deelnemers inschrijft, met per deelnemer de nodige gegevens.",
      },
      {
        q: "Wat kost een inschrijfsysteem op mijn website?",
        a: "Dat hangt af van de functies. Een formulier met een maximum aantal plekken is eenvoudiger dan inschrijven met betalen, een wachtlijst en meerdere deelnemers. Na de gratis website scan weet je wat bij jou past en wat het kost.",
      },
    ],
    gerelateerd: ["online-cursusplatform", "ticketverkoop", "ledenportaal"],
    eindKop: "Inschrijvingen die zichzelf bijhouden.",
    eindTekst:
      "Vraag een gratis website scan aan. We kijken naar je huidige website en laten zien hoe inschrijven er bij jou uit kan zien.",
  },
  {
    slug: "wordpress-plugin-laten-maken",
    naam: "WordPress plugin op maat",
    icon: "code-2",
    kort: "Een eigen plugin voor precies die ene functie, in plaats van drie plugins die het half doen.",
    metaTitle: "WordPress plugin laten maken op maat | MegaOnline.io",
    metaDescription:
      "Laat een WordPress plugin op maat maken voor een functie die geen bestaande plugin goed doet. Licht, veilig, in je eigen beheer en zonder jaarlijkse licentie.",
    serviceType: "Ontwikkeling van WordPress plugins op maat",
    eyebrow: "WordPress plugin laten maken",
    h1: ["Een eigen WordPress plugin voor ", "precies jouw functie."],
    lead: "Soms doet geen enkele plugin wat je nodig hebt. Of je stapelt er drie op elkaar en het werkt half. Dan bouwen we een plugin op maat die alleen doet wat jij nodig hebt, zonder overbodige code.",
    ticks: [
      "Alleen de functies die je gebruikt",
      "Geen jaarlijkse licentie",
      "Code die van jou is",
    ],
    probleemKop: ["Een stapel plugins maakt je site ", "traag en kwetsbaar."],
    probleemIntro:
      "Voor bijna alles bestaat een plugin. Maar elke plugin brengt eigen code, eigen instellingen en eigen updates mee. Na een tijdje weet niemand meer wat wat doet.",
    problemen: [
      {
        t: "Plugins die net niet passen",
        p: "De plugin doet 80 procent van wat je wilt. Voor de rest zoek je een tweede plugin of een omweg.",
      },
      {
        t: "Trage website",
        p: "Elke plugin laadt scripts en stijlen, ook op pagina's waar je hem niet gebruikt.",
      },
      {
        t: "Licenties en updates",
        p: "Jaarlijkse licenties lopen op en elke update kan iets anders laten breken.",
      },
    ],
    functiesKop: ["Wat een plugin op maat ", "oplevert."],
    functiesIntro:
      "We schrijven de plugin volgens de standaarden van WordPress, zodat hij netjes samenwerkt met je thema en met de rest van je site.",
    functies: [
      {
        icon: "zap",
        t: "Licht en snel",
        p: "Alleen de code die nodig is. Die wordt alleen geladen op de pagina's waar hij wordt gebruikt.",
      },
      {
        icon: "shield-check",
        t: "Veilig gebouwd",
        p: "Invoer wordt gecontroleerd en rechten zijn afgeschermd, volgens de richtlijnen van WordPress.",
      },
      {
        icon: "sliders-horizontal",
        t: "Eigen beheerscherm",
        p: "Instellingen en gegevens beheer je in een overzichtelijk scherm in WordPress.",
      },
      {
        icon: "database",
        t: "Eigen gegevens",
        p: "Met custom post types en velden, zodat je inhoud netjes gestructureerd is.",
      },
      {
        icon: "plug",
        t: "Koppelingen",
        p: "Gegevens ophalen uit of sturen naar een ander systeem via een API.",
      },
      {
        icon: "wrench",
        t: "Onderhoud",
        p: "We houden de plugin bij als WordPress of PHP een nieuwe versie krijgt.",
      },
    ],
    stappenKop: ["Van idee tot werkende ", "plugin."],
    stappen: [
      {
        t: "Wat moet het doen",
        p: "We zetten samen op papier wat de plugin moet kunnen en wat niet.",
      },
      { t: "Bouwen op een testomgeving", p: "We bouwen de plugin eerst los van je live website." },
      {
        t: "Testen met jouw gegevens",
        p: "Jij probeert hem uit. We passen aan tot hij doet wat je verwacht.",
      },
      {
        t: "Live en in onderhoud",
        p: "De plugin gaat live. Daarna houden we hem bij met nieuwe versies van WordPress.",
      },
    ],
    voorWieKop: "Wanneer een plugin op maat loont.",
    voorWieTekst:
      "Een eigen plugin is de moeite waard als een functie belangrijk is voor je bedrijf en standaardplugins tekortschieten. Bijvoorbeeld:",
    voorWie: [
      "Een berekening of calculator die specifiek is voor jouw aanbod",
      "Een koppeling met een systeem waar geen plugin voor bestaat",
      "Een overzicht of database die je nu in Excel bijhoudt",
      "Een formulier met logica die geen formulierplugin aankan",
      "Drie plugins vervangen door één die precies past",
      "Een functie die je aan je eigen klanten wilt aanbieden",
    ],
    faq: [
      {
        q: "Waarom een plugin laten maken als er al zoveel plugins zijn?",
        a: "Een bestaande plugin is gemaakt voor duizenden websites tegelijk. Daardoor zit er veel in wat jij niet gebruikt. Tegelijk mist soms net dat ene. Een plugin op maat doet alleen wat jij nodig hebt. Dat maakt hem lichter, overzichtelijker en makkelijker te onderhouden.",
      },
      {
        q: "Van wie is de code?",
        a: "Van jou. Je zit niet vast aan een licentie of een abonnement. Je kunt de plugin later ook door een andere ontwikkelaar laten aanpassen.",
      },
      {
        q: "Werkt de plugin met mijn huidige thema en page builder?",
        a: "Ja. We bouwen hem volgens de standaarden van WordPress, zodat hij samenwerkt met je thema en met page builders zoals Elementor. Waar nodig maken we er een eigen blok of widget voor.",
      },
      {
        q: "Wat gebeurt er bij een update van WordPress?",
        a: "We testen de plugin bij grote updates van WordPress en PHP. Heb je onderhoud bij ons, dan valt dat daaronder.",
      },
      {
        q: "Wat kost een WordPress plugin laten maken?",
        a: "Dat hangt helemaal af van wat de plugin moet doen. Een eenvoudig overzicht is iets anders dan een koppeling met een extern systeem. Na de gratis website scan weet je wat bij jou past en wat het kost.",
      },
    ],
    gerelateerd: ["klantportaal", "productconfigurator", "verhuursysteem"],
    eindKop: "Eén plugin die precies doet wat jij nodig hebt.",
    eindTekst:
      "Vraag een gratis website scan aan. We kijken welke plugins je nu gebruikt en wat er beter op maat kan.",
  },
  {
    slug: "verhuursysteem",
    naam: "Verhuursysteem",
    icon: "package",
    kort: "Beschikbaarheid, prijs per dag of dagdeel en online reserveren voor machines, materiaal, boten of fietsen.",
    metaTitle: "Verhuursysteem op je website laten bouwen | MegaOnline.io",
    metaDescription:
      "Een verhuursysteem op je eigen website. Klanten zien wat beschikbaar is, wat het kost per dag of dagdeel en reserveren direct. Voor machines, materiaal, boten, fietsen en meer.",
    serviceType: "Verhuursysteem en verhuursoftware op maat",
    eyebrow: "Verhuursysteem op maat",
    h1: ["Een verhuursysteem waarin klanten ", "zelf reserveren."],
    lead: "Bij verhuur draait alles om de vraag: is het vrij en wat kost het? Met een verhuursysteem op je eigen website ziet een klant meteen de beschikbaarheid en de prijs. Hij reserveert zonder te bellen.",
    ticks: [
      "Actuele beschikbaarheid per artikel",
      "Prijs per uur, dagdeel, dag of week",
      "Borg, extra's en bezorging in één keer",
    ],
    probleemKop: ["Elke reservering begint nu met ", "een telefoontje."],
    probleemIntro:
      "Zonder verhuursysteem moet een klant bellen of mailen om te vragen of iets vrij is. Buiten kantoortijd huurt hij dan bij een ander.",
    problemen: [
      {
        t: "Beschikbaarheid in je hoofd",
        p: "Wat is er wanneer verhuurd? Dat staat in een planbord of agenda, niet op je website.",
      },
      {
        t: "Prijs pas na een offerte",
        p: "De klant wil weten wat het kost voor drie dagen. Dat kan hij nergens zien.",
      },
      {
        t: "Dubbele verhuur",
        p: "Twee klanten reserveren hetzelfde artikel, omdat de planning niet overal gelijk loopt.",
      },
    ],
    functiesKop: ["Wat je verhuursysteem ", "regelt."],
    functiesIntro:
      "We bouwen het rond wat jij verhuurt en hoe je dat doet. Geen standaardsoftware die je werkwijze voorschrijft.",
    functies: [
      {
        icon: "calendar-range",
        t: "Beschikbaarheid",
        p: "Per artikel of per aantal op voorraad, rekening houdend met ophalen en terugbrengen.",
      },
      {
        icon: "calculator",
        t: "Prijs per periode",
        p: "Per uur, dagdeel, dag, weekend of week. Met staffels voor langere huur.",
      },
      {
        icon: "shopping-cart",
        t: "Meerdere artikelen",
        p: "Een klant reserveert meerdere artikelen tegelijk, met extra's zoals toebehoren of verzekering.",
      },
      {
        icon: "truck",
        t: "Ophalen of bezorgen",
        p: "De klant kiest. Bezorgkosten worden berekend op afstand of per zone.",
      },
      {
        icon: "wallet",
        t: "Borg en betaling",
        p: "Online betalen of aanbetalen, met de borg apart zichtbaar.",
      },
      {
        icon: "layout-dashboard",
        t: "Planning voor jou",
        p: "Een overzicht van wat er vandaag de deur uitgaat en wat terugkomt.",
      },
    ],
    stappenKop: ["Zo reserveert een ", "klant."],
    stappen: [
      {
        t: "Artikel kiezen",
        p: "De klant bekijkt het aanbod, met foto's, specificaties en prijs.",
      },
      {
        t: "Periode kiezen",
        p: "Hij kiest begin en eind en ziet meteen of het vrij is en wat het kost.",
      },
      {
        t: "Extra's en betalen",
        p: "Toebehoren, bezorging en verzekering erbij. Daarna online betalen of aanbetalen.",
      },
      {
        t: "Bevestiging",
        p: "De reservering staat in jouw planning. De klant krijgt een bevestiging met de afspraken.",
      },
    ],
    voorWieKop: "Voor wie een verhuursysteem werkt.",
    voorWieTekst:
      "Een verhuursysteem loont voor elk bedrijf dat spullen per periode verhuurt. Bijvoorbeeld:",
    voorWie: [
      "Machine- en gereedschapsverhuur",
      "Bootverhuur en sloepverhuur",
      "Fietsverhuur en e-bikes",
      "Partyverhuur en evenementenmateriaal",
      "Aanhangers, busjes en campers",
      "Audio, licht en podiumverhuur",
    ],
    faq: [
      {
        q: "Waarom een verhuursysteem op maat en geen verhuursoftware?",
        a: "Verhuursoftware is vaak een los pakket met een abonnement, een eigen omgeving en een standaard werkwijze. Een verhuursysteem op maat zit in je eigen website, werkt zoals jij werkt en kost geen licentie per gebruiker.",
      },
      {
        q: "Kan ik ook artikelen verhuren waarvan ik er meerdere heb?",
        a: "Ja. Je stelt per artikel in hoeveel er op voorraad zijn. Het systeem houdt bij hoeveel er in een periode nog vrij zijn.",
      },
      {
        q: "Kan ik tijd tussen twee verhuren inplannen?",
        a: "Ja. Je stelt per artikel in hoeveel tijd je nodig hebt voor schoonmaak of controle. Die tijd staat dan niet als beschikbaar online.",
      },
      {
        q: "Kunnen reserveringen via de telefoon in hetzelfde systeem?",
        a: "Ja. Jij of je medewerkers voeren telefonische reserveringen in hetzelfde systeem in. Zo is de beschikbaarheid online altijd actueel.",
      },
      {
        q: "Wat kost een verhuursysteem laten bouwen?",
        a: "Dat hangt af van je aanbod en de regels die erbij horen. Na de gratis website scan weet je wat bij jou past en wat het kost.",
      },
    ],
    gerelateerd: [
      "vakantiewoning-boekingssysteem",
      "camping-reserveringssysteem",
      "productconfigurator",
    ],
    eindKop: "Laat klanten huren zonder eerst te bellen.",
    eindTekst:
      "Vraag een gratis website scan aan. We kijken naar je huidige website en laten zien hoe online verhuren er bij jou uit kan zien.",
  },
  {
    slug: "online-cursusplatform",
    naam: "Online cursusplatform",
    icon: "graduation-cap",
    kort: "Je kennis online verkopen: lessen, video's, voortgang en certificaten op je eigen website.",
    metaTitle: "Online cursusplatform laten maken in WordPress | MegaOnline.io",
    metaDescription:
      "Verkoop je cursussen en trainingen online op je eigen website. Een cursusplatform op maat met lessen, video, voortgang, toetsen en certificaten. Zonder commissie per verkoop.",
    serviceType: "Online cursusplatform en e-learning op maat",
    eyebrow: "Online cursusplatform",
    h1: ["Je kennis online verkopen, op je ", "eigen platform."],
    lead: "Met een online cursusplatform op je eigen website verkoop je trainingen zonder commissie aan een groot platform. Cursisten kopen, loggen in en volgen de lessen in hun eigen tempo.",
    ticks: [
      "Op je eigen website, geen commissie per verkoop",
      "Voortgang, toetsen en certificaten",
      "Losse cursussen of een abonnement",
    ],
    probleemKop: ["Je kennis zit nu vast aan ", "jouw agenda."],
    probleemIntro:
      "Een training geven kan maar op één plek tegelijk. Online cursussen laten je dezelfde kennis verkopen zonder dat jij er steeds bij hoeft te zijn.",
    problemen: [
      {
        t: "Grote platforms nemen een deel",
        p: "Een cursus op een groot platform kost je per verkoop een percentage en je klant is niet van jou.",
      },
      {
        t: "Losse tools aan elkaar geplakt",
        p: "Video op de ene plek, betalen op een andere en de cursisten in een mailinglijst.",
      },
      {
        t: "Geen zicht op voortgang",
        p: "Je weet niet wie welke les heeft gevolgd en wie halverwege is afgehaakt.",
      },
    ],
    functiesKop: ["Wat er in je cursusplatform ", "kan."],
    functiesIntro:
      "We bouwen het platform rond hoe jij lesgeeft. Van één losse cursus tot een complete academie.",
    functies: [
      {
        icon: "book-open",
        t: "Modules en lessen",
        p: "Cursussen opgedeeld in modules en lessen, met tekst, video en downloads.",
      },
      {
        icon: "video",
        t: "Video afschermen",
        p: "Video's zijn alleen te bekijken voor wie de cursus heeft gekocht.",
      },
      {
        icon: "bar-chart-2",
        t: "Voortgang",
        p: "Cursisten zien hoe ver ze zijn. Jij ziet wie waar is.",
      },
      {
        icon: "check-circle",
        t: "Toetsen en opdrachten",
        p: "Een korte toets na een module, of een opdracht die cursisten uploaden.",
      },
      {
        icon: "award",
        t: "Certificaat",
        p: "Na afronding automatisch een certificaat op naam als pdf.",
      },
      {
        icon: "credit-card",
        t: "Verkopen en abonnementen",
        p: "Losse cursussen, bundels of een maandabonnement voor toegang tot alles.",
      },
    ],
    stappenKop: ["Zo volgt een cursist je ", "cursus."],
    stappen: [
      {
        t: "Kopen",
        p: "De cursist kiest een cursus, betaalt online en krijgt meteen een account.",
      },
      { t: "Inloggen", p: "Hij komt in zijn eigen omgeving met al zijn cursussen." },
      {
        t: "Leren in eigen tempo",
        p: "Les voor les, met video, opdrachten en zijn voortgang in beeld.",
      },
      {
        t: "Afronden",
        p: "Na de laatste toets krijgt hij zijn certificaat. Jij krijgt een seintje.",
      },
    ],
    voorWieKop: "Voor wie een cursusplatform werkt.",
    voorWieTekst:
      "Een eigen cursusplatform loont als je kennis hebt die je vaker wilt verkopen dan je kunt lesgeven. Bijvoorbeeld:",
    voorWie: [
      "Trainers en coaches",
      "Opleidingsinstituten",
      "Bedrijven die klanten of medewerkers opleiden",
      "Experts die een online academie willen",
      "Brancheverenigingen met bijscholing",
      "Sport- en yogadocenten met online lessen",
    ],
    faq: [
      {
        q: "Waarom een eigen cursusplatform en niet een groot online platform?",
        a: "Op een groot platform betaal je per verkoop een deel van je omzet. Bovendien zijn de klantgegevens niet van jou. Op je eigen website houd je de volledige opbrengst, bepaal je zelf de prijs en kun je cursisten later zelf benaderen.",
      },
      {
        q: "Waar staan de video's?",
        a: "Meestal bij een videodienst die gemaakt is voor snelle en afgeschermde video. Dus niet op je eigen server. Op je website zijn ze alleen te zien voor wie de cursus heeft gekocht.",
      },
      {
        q: "Kan ik cursussen ook aan bedrijven verkopen?",
        a: "Ja. Een bedrijf kan meerdere plekken kopen en die verdelen over medewerkers. De contactpersoon ziet dan de voortgang van zijn team.",
      },
      {
        q: "Kan ik zelf nieuwe cursussen toevoegen?",
        a: "Ja. Je maakt in WordPress een nieuwe cursus aan, zet de lessen erin en publiceert hem. Daar heb je ons niet voor nodig.",
      },
      {
        q: "Wat kost een online cursusplatform laten maken?",
        a: "Dat hangt af van de functies, zoals toetsen, certificaten en abonnementen. Na de gratis website scan weet je wat bij jou past en wat het kost.",
      },
    ],
    gerelateerd: ["inschrijfformulier", "ledenportaal", "klantportaal"],
    eindKop: "Verkoop je kennis ook als je niet zelf voor de groep staat.",
    eindTekst:
      "Vraag een gratis website scan aan. We kijken naar je huidige website en laten zien hoe een cursusplatform er bij jou uit kan zien.",
  },
  {
    slug: "ticketverkoop",
    naam: "Ticketverkoop",
    icon: "ticket",
    kort: "Tickets verkopen voor je evenement via je eigen website, met QR-codes en scannen bij de ingang.",
    metaTitle: "Tickets verkopen voor je evenement op je eigen website | MegaOnline.io",
    metaDescription:
      "Verkoop tickets voor je evenement via je eigen website. Met ticketsoorten, early bird, QR-codes, scannen bij de deur en zonder hoge servicekosten per ticket.",
    serviceType: "Ticketverkoop en ticketsysteem voor evenementen",
    eyebrow: "Tickets verkopen voor je evenement",
    h1: ["Tickets verkopen via je eigen website, ", "zonder tussenpartij."],
    lead: "Een ticketplatform rekent kosten per ticket en stuurt je bezoekers naar hun eigen site. Met ticketverkoop op je eigen website houd je de bezoeker, de gegevens en een groter deel van de opbrengst.",
    ticks: [
      "Ticketsoorten, early bird en kortingscodes",
      "QR-code per ticket en scannen aan de deur",
      "Bezoekersgegevens blijven van jou",
    ],
    probleemKop: ["Je evenement, maar de bezoeker is van ", "een ander."],
    probleemIntro:
      "Een groot ticketplatform is makkelijk om mee te starten. Na een paar edities merk je wat het kost.",
    problemen: [
      {
        t: "Kosten per ticket",
        p: "Servicekosten per ticket lopen bij een groot evenement flink op, voor jou of voor je bezoeker.",
      },
      {
        t: "Bezoekers weg van je site",
        p: "De koopknop stuurt mensen naar een ander platform, met andere evenementen ernaast.",
      },
      {
        t: "Gegevens niet in jouw handen",
        p: "Wie er kwam, weet het platform beter dan jij. Voor de volgende editie begin je opnieuw.",
      },
    ],
    functiesKop: ["Wat er in je ticketsysteem ", "kan."],
    functiesIntro:
      "We bouwen de ticketverkoop in je eigen website, voor één evenement of een hele reeks.",
    functies: [
      {
        icon: "layers",
        t: "Ticketsoorten",
        p: "Regulier, VIP, groepen of dagkaarten. Elk met een eigen prijs en een eigen aantal.",
      },
      {
        icon: "percent",
        t: "Early bird en kortingscodes",
        p: "Prijzen die op een datum of na een aantal verkochte tickets veranderen.",
      },
      {
        icon: "smartphone",
        t: "Ticket met QR-code",
        p: "Na betaling krijgt de koper zijn tickets per mail, met een eigen QR-code per persoon.",
      },
      {
        icon: "check-circle",
        t: "Scannen aan de deur",
        p: "Met een telefoon de QR-code scannen. Een ticket kan maar één keer naar binnen.",
      },
      {
        icon: "gift",
        t: "Extra's",
        p: "Munten, merchandise of een parkeerkaart direct bij het ticket verkopen.",
      },
      {
        icon: "bar-chart-3",
        t: "Verkoop live in beeld",
        p: "Hoeveel tickets per soort verkocht zijn en hoeveel er nog over zijn.",
      },
    ],
    stappenKop: ["Zo koopt een bezoeker een ", "ticket."],
    stappen: [
      { t: "Evenement kiezen", p: "Op je eigen website, met datum, line-up en ticketsoorten." },
      { t: "Tickets en extra's", p: "Het aantal tickets kiezen en eventueel extra's toevoegen." },
      { t: "Betalen", p: "Online betalen met de bekende betaalmethoden." },
      { t: "Ticket in de mail", p: "Direct de tickets met QR-code. Aan de deur scan je ze." },
    ],
    voorWieKop: "Voor wie eigen ticketverkoop werkt.",
    voorWieTekst:
      "Eigen ticketverkoop loont als je regelmatig evenementen organiseert of een vast publiek hebt. Bijvoorbeeld:",
    voorWie: [
      "Feest- en evenementenorganisatoren",
      "Theaters en kleine podia",
      "Sportevenementen en toernooien",
      "Congressen en zakelijke events",
      "Festivals en markten",
      "Verenigingen met jaarlijkse evenementen",
    ],
    faq: [
      {
        q: "Waarom tickets verkopen via mijn eigen website?",
        a: "Je betaalt geen servicekosten per ticket aan een platform, de bezoeker blijft op jouw website en de gegevens zijn van jou. Dat laatste is handig voor de volgende editie, bijvoorbeeld voor een voorverkoop voor vaste bezoekers.",
      },
      {
        q: "Hoe werkt scannen aan de deur?",
        a: "Elk ticket krijgt een unieke QR-code. Bij de ingang scan je die met een telefoon. Het systeem laat zien of het ticket geldig is en of het al gebruikt is.",
      },
      {
        q: "Kunnen bezoekers hun ticket doorverkopen of op naam zetten?",
        a: "Dat kan, als je dat wilt. We kunnen tickets op naam zetten en een manier inbouwen om een ticket over te dragen.",
      },
      {
        q: "Is mijn website zwaar genoeg als de verkoop opent?",
        a: "Bij een grote drukte op één moment kijken we vooraf naar de hosting en zorgen we dat de verkooppagina licht blijft. Bij zeer grote evenementen bespreken we of een wachtrij nodig is.",
      },
      {
        q: "Wat kost ticketverkoop op mijn website?",
        a: "Dat hangt af van het aantal evenementen, ticketsoorten en extra's. Na de gratis website scan weet je wat bij jou past en wat het kost.",
      },
    ],
    gerelateerd: ["inschrijfformulier", "ledenportaal", "camping-reserveringssysteem"],
    eindKop: "Je evenement, je bezoekers, je opbrengst.",
    eindTekst:
      "Vraag een gratis website scan aan. We kijken naar je huidige website en laten zien hoe ticketverkoop er bij jou uit kan zien.",
  },
  {
    slug: "camping-reserveringssysteem",
    naam: "Camping reserveringssysteem",
    icon: "map",
    kort: "Plaatsen en accommodaties online reserveren, met plattegrond, seizoensprijzen en toeristenbelasting.",
    metaTitle: "Camping reserveringssysteem op je eigen website | MegaOnline.io",
    metaDescription:
      "Een reserveringssysteem voor je camping op je eigen website. Gasten kiezen een plek op de plattegrond, zien de prijs inclusief toeslagen en reserveren direct. Zonder commissie.",
    serviceType: "Reserveringssysteem voor campings op maat",
    eyebrow: "Camping reserveringssysteem",
    h1: ["Gasten reserveren hun plek op je camping ", "zelf."],
    lead: "Gasten willen zien welke plek nog vrij is en wat een week kost, inclusief alles. Met een reserveringssysteem op je eigen website kiezen ze hun plek en boeken ze direct, zonder tussenkomst van een boekingssite.",
    ticks: [
      "Plek kiezen op een plattegrond",
      "Seizoensprijzen en toeslagen automatisch",
      "Geen commissie per boeking",
    ],
    probleemKop: ["Elke boeking via een platform kost je ", "commissie."],
    probleemIntro:
      "Veel campings krijgen hun boekingen via grote platforms of via de telefoon. Het eerste kost geld, het tweede kost tijd.",
    problemen: [
      {
        t: "Commissie per boeking",
        p: "Een boekingsplatform neemt een deel van elke reservering, ook van gasten die al jaren terugkomen.",
      },
      {
        t: "Prijs pas na een mail",
        p: "Gasten willen weten wat het kost met twee kinderen, een hond en stroom. Dat zien ze nu niet.",
      },
      {
        t: "Plekken dubbel geboekt",
        p: "Reserveringen via telefoon, mail en platforms lopen door elkaar.",
      },
    ],
    functiesKop: ["Wat je reserveringssysteem ", "regelt."],
    functiesIntro: "We bouwen het rond jouw camping: je plekken, je accommodaties en je regels.",
    functies: [
      {
        icon: "map-pin",
        t: "Plattegrond",
        p: "Gasten kiezen een plek op een kaart van je camping, met de kenmerken per plek.",
      },
      {
        icon: "calendar-days",
        t: "Beschikbaarheid",
        p: "Per plek of accommodatie, met minimale verblijfsduur en vaste aankomstdagen.",
      },
      {
        icon: "calculator",
        t: "Prijs inclusief alles",
        p: "Seizoensprijzen, personen, huisdieren, stroom en toeristenbelasting in één bedrag.",
      },
      {
        icon: "home",
        t: "Plaatsen en accommodaties",
        p: "Kampeerplekken, chalets, safaritenten en trekkershutten in één systeem.",
      },
      {
        icon: "credit-card",
        t: "Aanbetaling",
        p: "Online een aanbetaling, het restant later. Met automatische herinnering.",
      },
      {
        icon: "mail",
        t: "Bevestiging en info",
        p: "Een bevestiging met routebeschrijving en een mail met praktische info vlak voor aankomst.",
      },
    ],
    stappenKop: ["Zo reserveert een ", "gast."],
    stappen: [
      {
        t: "Datum en gezelschap",
        p: "De gast kiest aankomst, vertrek en met hoeveel personen hij komt.",
      },
      {
        t: "Plek kiezen",
        p: "Op de plattegrond ziet hij welke plekken vrij zijn en wat ze kosten.",
      },
      { t: "Aanbetalen", p: "Hij vult zijn gegevens in en betaalt de aanbetaling online." },
      {
        t: "Bevestiging",
        p: "De reservering staat in jouw overzicht. De gast krijgt alle info per mail.",
      },
    ],
    voorWieKop: "Voor wie dit werkt.",
    voorWieTekst:
      "Een eigen reserveringssysteem loont voor elk verblijf met plekken of accommodaties die per nacht worden verhuurd. Bijvoorbeeld:",
    voorWie: [
      "Campings en minicampings",
      "Kampeerboerderijen",
      "Vakantieparken met chalets",
      "Glampings en safaritenten",
      "Camperplaatsen",
      "Groepsaccommodaties",
    ],
    faq: [
      {
        q: "Kan ik naast mijn eigen website ook via boekingsplatforms blijven verkopen?",
        a: "Ja. Je kunt platforms houden voor nieuwe gasten en terugkerende gasten direct via je eigen website laten boeken. Of een koppeling met een platform mogelijk is, hangt af van dat platform. Dat zoeken we vooraf uit.",
      },
      {
        q: "Hoe gaat het systeem om met toeristenbelasting?",
        a: "Je stelt het bedrag per persoon per nacht in. Het systeem rekent het mee in de prijs die de gast ziet. In je overzicht zie je het apart.",
      },
      {
        q: "Kunnen vaste gasten hun plek van vorig jaar terugboeken?",
        a: "Dat kan. We kunnen vaste gasten een voorrangsperiode geven of een link sturen om hun plek van vorig jaar te reserveren.",
      },
      {
        q: "Kan ik telefonische reserveringen in hetzelfde systeem zetten?",
        a: "Ja. Jij voert ze in hetzelfde overzicht in. Zo staat online altijd de juiste beschikbaarheid.",
      },
      {
        q: "Wat kost een camping reserveringssysteem?",
        a: "Dat hangt af van het aantal plekken, soorten accommodaties en prijsregels. Na de gratis website scan weet je wat bij jou past en wat het kost.",
      },
    ],
    gerelateerd: ["vakantiewoning-boekingssysteem", "verhuursysteem", "ticketverkoop"],
    eindKop: "Meer directe boekingen, minder commissie.",
    eindTekst:
      "Vraag een gratis website scan aan. We kijken naar je huidige website en laten zien hoe reserveren er bij jouw camping uit kan zien.",
  },
  {
    slug: "vakantiewoning-boekingssysteem",
    naam: "Boekingssysteem vakantiewoning",
    icon: "home",
    kort: "Je vakantiehuis direct verhuren via je eigen website, met beschikbaarheid, prijs per nacht en online betalen.",
    metaTitle: "Boekingssysteem voor je vakantiewoning laten maken | MegaOnline.io",
    metaDescription:
      "Verhuur je vakantiewoning of vakantiehuis direct via je eigen website. Een boekingssysteem met beschikbaarheid, prijs per nacht, schoonmaakkosten en online betalen. Zonder commissie.",
    serviceType: "Boekingssysteem voor vakantiewoningen op maat",
    eyebrow: "Boekingssysteem vakantiewoning",
    h1: ["Je vakantiewoning verhuren via je ", "eigen website."],
    lead: "Boekingsplatforms zijn handig om gevonden te worden, maar je betaalt voor elke boeking. Met een eigen boekingssysteem boeken gasten die je al kennen, of die je via Google vinden, direct bij jou.",
    ticks: [
      "Beschikbaarheid en prijs per nacht",
      "Online betalen of aanbetalen",
      "Geen commissie op directe boekingen",
    ],
    probleemKop: ["Ook terugkerende gasten boeken nu via ", "een platform."],
    probleemIntro:
      "Gasten die tevreden waren, komen graag terug. Als ze dan alleen via een platform kunnen boeken, betaal je opnieuw commissie.",
    problemen: [
      {
        t: "Commissie op elke boeking",
        p: "Ook op gasten die je zelf al kent. Dat is een flink deel van je opbrengst per jaar.",
      },
      {
        t: "Boeken via mail en app",
        p: "Wie direct wil boeken, mailt of appt. Daarna volgen beschikbaarheid, prijs en betaling in losse berichten.",
      },
      {
        t: "Agenda's die niet gelijk lopen",
        p: "Je eigen agenda en die van platforms lopen niet altijd synchroon.",
      },
    ],
    functiesKop: ["Wat je boekingssysteem ", "regelt."],
    functiesIntro:
      "Voor één vakantiehuis of een handvol woningen. We bouwen het op je eigen website, in je eigen stijl.",
    functies: [
      {
        icon: "calendar-range",
        t: "Beschikbaarheidskalender",
        p: "Gasten zien direct welke data vrij zijn, met minimaal aantal nachten.",
      },
      {
        icon: "calculator",
        t: "Prijs per nacht",
        p: "Hoog- en laagseizoen, weekendprijzen en vaste kosten zoals schoonmaak.",
      },
      {
        icon: "refresh-cw",
        t: "Agenda synchroniseren",
        p: "Boekingen van platforms en van je eigen site in één agenda, via iCal als het platform dat biedt.",
      },
      {
        icon: "credit-card",
        t: "Online betalen",
        p: "Een aanbetaling bij boeken en het restant voor aankomst, met automatische herinnering.",
      },
      {
        icon: "images",
        t: "Woning goed in beeld",
        p: "Foto's, plattegrond, voorzieningen en de omgeving op een pagina die verkoopt.",
      },
      {
        icon: "mail",
        t: "Mails voor en na het verblijf",
        p: "Bevestiging, praktische info voor aankomst en na afloop een vraag om een review.",
      },
    ],
    stappenKop: ["Zo boekt een ", "gast."],
    stappen: [
      { t: "Data kiezen", p: "In de kalender ziet de gast wat vrij is." },
      { t: "Prijs zien", p: "Meteen de totaalprijs, inclusief schoonmaak en toeristenbelasting." },
      { t: "Boeken en betalen", p: "Gegevens invullen en de aanbetaling online voldoen." },
      { t: "Alles per mail", p: "Een bevestiging en vlak voor aankomst de praktische info." },
    ],
    voorWieKop: "Voor wie dit werkt.",
    voorWieTekst:
      "Een eigen boekingssysteem loont als je een of meer woningen per nacht of week verhuurt. Bijvoorbeeld:",
    voorWie: [
      "Eigenaren van een vakantiehuis",
      "Verhuurders van meerdere vakantiewoningen",
      "B&B's en gastenverblijven",
      "Vakantiewoningen in het buitenland",
      "Groepsaccommodaties",
      "Tiny houses en bijzondere overnachtingen",
    ],
    faq: [
      {
        q: "Kan ik naast mijn eigen site op boekingsplatforms blijven staan?",
        a: "Ja. Veel verhuurders doen dat: platforms voor nieuwe gasten, de eigen website voor terugkerende gasten en voor wie via Google zoekt. Met een gedeelde agenda voorkom je dubbele boekingen.",
      },
      {
        q: "Hoe voorkom ik dubbele boekingen?",
        a: "Door alle boekingen in één agenda te zetten. Veel platforms bieden een iCal-link. Die koppelen we, zodat een boeking op het ene kanaal de data op het andere blokkeert.",
      },
      {
        q: "Kan ik verschillende prijzen per seizoen instellen?",
        a: "Ja. Je stelt periodes in met een eigen prijs per nacht, een minimum aantal nachten en eventueel vaste aankomstdagen.",
      },
      {
        q: "Werkt het ook voor een woning in het buitenland?",
        a: "Ja. De website kan in meerdere talen en de bedragen zijn in euro. Toeristenbelasting en andere lokale kosten stel je zelf in.",
      },
      {
        q: "Wat kost een boekingssysteem voor mijn vakantiewoning?",
        a: "Dat hangt af van het aantal woningen en de koppelingen met platforms. Na de gratis website scan weet je wat bij jou past en wat het kost.",
      },
    ],
    gerelateerd: ["camping-reserveringssysteem", "verhuursysteem", "inschrijfformulier"],
    eindKop: "Laat gasten direct bij jou boeken.",
    eindTekst:
      "Vraag een gratis website scan aan. We kijken naar je huidige website en laten zien hoe direct boeken er bij jou uit kan zien.",
  },
  {
    slug: "productconfigurator",
    naam: "Productconfigurator",
    icon: "sliders-horizontal",
    kort: "Klanten stellen zelf hun product samen en zien direct de prijs, of vragen een offerte aan die klopt.",
    metaTitle: "Productconfigurator of offerteconfigurator op je website | MegaOnline.io",
    metaDescription:
      "Een productconfigurator op je website. Klanten kiezen maten, materialen en opties en zien direct de prijs, of sturen een complete offerteaanvraag. Op maat gebouwd voor jouw product.",
    serviceType: "Productconfigurator en prijscalculator op maat",
    eyebrow: "Productconfigurator op maat",
    h1: ["Klanten stellen hun product zelf samen en zien ", "direct de prijs."],
    lead: "Bij maatwerkproducten moet een klant nu vaak een offerte aanvragen om te weten wat iets kost. Met een productconfigurator kiest hij zelf maten, materialen en opties en ziet hij meteen wat het wordt.",
    ticks: [
      "Opties en maten kiezen, stap voor stap",
      "De prijs rekent live mee",
      "Een offerteaanvraag met alle details",
    ],
    probleemKop: ["Offerteaanvragen die je eerst moet ", "uitvragen."],
    probleemIntro:
      "Een offerteformulier met een tekstvak levert aanvragen op waar de helft van de informatie in ontbreekt. Dan begint het mailen.",
    problemen: [
      {
        t: "Onvolledige aanvragen",
        p: "Maten, materiaal of kleur ontbreken. Je moet eerst terugmailen voor je een prijs kunt geven.",
      },
      {
        t: "Klanten haken af zonder prijs",
        p: "Wie geen idee heeft wat iets ongeveer kost, vraagt geen offerte aan en kijkt verder.",
      },
      {
        t: "Rekenwerk per aanvraag",
        p: "Elke offerte reken je met de hand of in een spreadsheet uit.",
      },
    ],
    functiesKop: ["Wat je configurator ", "doet."],
    functiesIntro:
      "We zetten jouw prijsregels om in een configurator op je website. Jij beheert de prijzen, de configurator rekent.",
    functies: [
      {
        icon: "list-ordered",
        t: "Stap voor stap kiezen",
        p: "Maat, materiaal, kleur en opties in een logische volgorde.",
      },
      {
        icon: "filter",
        t: "Alleen wat kan",
        p: "Opties die niet samengaan, worden niet getoond. Zo komt er geen onmogelijke bestelling binnen.",
      },
      {
        icon: "calculator",
        t: "Live prijs",
        p: "De prijs rekent mee bij elke keuze, met jouw prijsregels en staffels.",
      },
      {
        icon: "image",
        t: "Beeld bij de keuze",
        p: "Een afbeelding of tekening die meeverandert met de gekozen opties.",
      },
      {
        icon: "file-text",
        t: "Complete offerteaanvraag",
        p: "Alle keuzes komen netjes in de aanvraag. De klant krijgt een samenvatting als pdf.",
      },
      {
        icon: "shopping-cart",
        t: "Direct bestellen",
        p: "Als je dat wilt, gaat de samenstelling meteen door naar de winkelwagen.",
      },
    ],
    stappenKop: ["Zo stelt een klant zijn product ", "samen."],
    stappen: [
      { t: "Basis kiezen", p: "De klant begint met het product en de maat." },
      { t: "Opties toevoegen", p: "Materiaal, kleur en extra's, met de prijs die meeloopt." },
      { t: "Overzicht", p: "Een samenvatting van alle keuzes en de totaalprijs." },
      {
        t: "Aanvragen of bestellen",
        p: "Een offerteaanvraag met alle details, of meteen afrekenen.",
      },
    ],
    voorWieKop: "Voor wie een configurator werkt.",
    voorWieTekst:
      "Een productconfigurator loont als je product varianten heeft die de prijs bepalen. Bijvoorbeeld:",
    voorWie: [
      "Maatwerk meubels, keukens en kasten",
      "Raamdecoratie, zonwering en kozijnen",
      "Natuursteen, werkbladen en vloeren",
      "Tuinhuizen, overkappingen en schuttingen",
      "Bedrukte en gepersonaliseerde producten",
      "Machines en installaties met opties",
    ],
    faq: [
      {
        q: "Wat is het verschil tussen een productconfigurator en een offerteconfigurator?",
        a: "Bij een productconfigurator rekent de klant af. Bij een offerteconfigurator stuurt hij een aanvraag met alle keuzes. Daarna maak jij de definitieve offerte. Welke past, hangt af van hoe vast je prijzen zijn.",
      },
      {
        q: "Kan ik zelf prijzen en opties aanpassen?",
        a: "Ja. Prijzen, opties en regels beheer je in WordPress. De configurator gebruikt altijd de actuele instellingen.",
      },
      {
        q: "Wat als mijn prijs afhangt van ingewikkelde berekeningen?",
        a: "Dat is juist waar maatwerk het verschil maakt. We zetten jouw rekenregels, zoals prijs per vierkante meter, staffels of toeslagen, om in code. Vaak beginnen we met de spreadsheet die je nu al gebruikt.",
      },
      {
        q: "Kan de aanvraag naar mijn CRM of offertesysteem?",
        a: "Vaak wel. Biedt je systeem een koppeling, dan komt de aanvraag daar direct in met alle keuzes.",
      },
      {
        q: "Wat kost een productconfigurator laten maken?",
        a: "Dat hangt af van het aantal opties en hoe ingewikkeld de prijsregels zijn. Na de gratis website scan weet je wat bij jou past en wat het kost.",
      },
    ],
    gerelateerd: ["b2b-portaal", "wordpress-plugin-laten-maken", "verhuursysteem"],
    eindKop: "Aanvragen waar je meteen een prijs op kunt zetten.",
    eindTekst:
      "Vraag een gratis website scan aan. We kijken naar je huidige website en laten zien hoe een configurator er bij jou uit kan zien.",
  },
  {
    slug: "winkelzoeker",
    naam: "Winkelzoeker en dealer locator",
    icon: "map-pin",
    kort: "Bezoekers vinden het dichtstbijzijnde verkooppunt, de dealer of de vestiging op een kaart.",
    metaTitle: "Winkelzoeker of dealer locator op je website | MegaOnline.io",
    metaDescription:
      "Een winkelzoeker of dealer locator op je website. Bezoekers vullen hun postcode in en vinden het dichtstbijzijnde verkooppunt, de dealer of de vestiging op een kaart.",
    serviceType: "Winkelzoeker en dealer locator op maat",
    eyebrow: "Winkelzoeker en dealer locator",
    h1: ["Bezoekers vinden het dichtstbijzijnde ", "verkooppunt."],
    lead: "Wie je product wil kopen, wil weten waar dat kan. Met een winkelzoeker of dealer locator vult een bezoeker zijn postcode in en ziet hij meteen de verkooppunten bij hem in de buurt.",
    ticks: [
      "Zoeken op postcode of plaats",
      "Kaart en lijst met afstand",
      "Filteren op assortiment of dienst",
    ],
    probleemKop: ["Een lijst met adressen helpt ", "niemand verder."],
    probleemIntro:
      "Veel merken zetten hun verkooppunten in een lange lijst op een pagina. Wie daar moet zoeken naar zijn eigen regio, belt liever.",
    problemen: [
      {
        t: "Lange lijst zonder zoekfunctie",
        p: "Bezoekers scrollen door alle adressen om er een in de buurt te vinden.",
      },
      {
        t: "Verouderde gegevens",
        p: "Een dealer is gestopt of verhuisd, maar staat nog op de site.",
      },
      {
        t: "Niet zichtbaar wat waar kan",
        p: "Niet elk verkooppunt heeft hetzelfde assortiment. De bezoeker ziet het verschil niet.",
      },
    ],
    functiesKop: ["Wat je winkelzoeker ", "doet."],
    functiesIntro:
      "We bouwen de winkelzoeker op je eigen website, met de vestigingen als eigen inhoud in WordPress.",
    functies: [
      {
        icon: "search",
        t: "Zoeken op postcode",
        p: "Postcode of plaatsnaam invullen, of de eigen locatie gebruiken.",
      },
      {
        icon: "map",
        t: "Kaart en lijst",
        p: "Alle verkooppunten op een kaart, met daarnaast een lijst gesorteerd op afstand.",
      },
      {
        icon: "filter",
        t: "Filteren",
        p: "Op assortiment, dienst of type verkooppunt, zoals showroom of servicepunt.",
      },
      {
        icon: "building-2",
        t: "Pagina per vestiging",
        p: "Een eigen pagina per locatie, met openingstijden en route. Dat helpt ook bij lokaal gevonden worden.",
      },
      {
        icon: "upload-cloud",
        t: "Importeren",
        p: "Een lijst met verkooppunten uit Excel in één keer inladen en bijwerken.",
      },
      {
        icon: "route",
        t: "Route plannen",
        p: "Met één tik de route openen in de kaartapp op de telefoon.",
      },
    ],
    stappenKop: ["Zo vindt een bezoeker een ", "verkooppunt."],
    stappen: [
      { t: "Postcode invullen", p: "Of de eigen locatie delen op de telefoon." },
      { t: "Resultaten zien", p: "De dichtstbijzijnde verkooppunten op kaart en in een lijst." },
      {
        t: "Filteren",
        p: "Alleen de punten die het gezochte product of de gezochte dienst hebben.",
      },
      { t: "Erheen", p: "Openingstijden bekijken, bellen of de route openen." },
    ],
    voorWieKop: "Voor wie een winkelzoeker werkt.",
    voorWieTekst:
      "Een winkelzoeker loont als je product via anderen wordt verkocht of als je meerdere vestigingen hebt. Bijvoorbeeld:",
    voorWie: [
      "Merken met verkooppunten in winkels",
      "Importeurs met een dealernetwerk",
      "Franchiseorganisaties",
      "Bedrijven met meerdere vestigingen",
      "Producenten met installateurs of verwerkers",
      "Servicenetwerken en afhaalpunten",
    ],
    faq: [
      {
        q: "Wat is het verschil tussen een winkelzoeker en een dealer locator?",
        a: "Het is hetzelfde, met een andere naam. Een winkelzoeker gebruik je vaak voor winkels, een dealer locator voor dealers of installateurs. De werking is gelijk: zoeken op locatie en de dichtstbijzijnde resultaten zien.",
      },
      {
        q: "Welke kaart gebruiken jullie?",
        a: "Dat hangt af van je wensen. Google Maps is het bekendst. Er zijn ook alternatieven zonder kosten per weergave. We bespreken vooraf wat het beste past bij het aantal bezoekers.",
      },
      {
        q: "Kunnen dealers zelf hun gegevens bijwerken?",
        a: "Dat kan. We kunnen dealers een eigen login geven waarmee ze hun openingstijden en contactgegevens zelf aanpassen.",
      },
      {
        q: "Helpt een pagina per vestiging bij Google?",
        a: "Ja. Een pagina per vestiging met adres, openingstijden en een eigen tekst helpt om gevonden te worden op zoekopdrachten zoals je product met een plaatsnaam erbij.",
      },
      {
        q: "Wat kost een winkelzoeker op mijn website?",
        a: "Dat hangt af van het aantal locaties, de filters en of dealers zelf mogen bijwerken. Na de gratis website scan weet je wat bij jou past en wat het kost.",
      },
    ],
    gerelateerd: ["b2b-portaal", "productconfigurator", "occasions-website"],
    eindKop: "Laat bezoekers zien waar ze je product kunnen kopen.",
    eindTekst:
      "Vraag een gratis website scan aan. We kijken naar je huidige website en laten zien hoe een winkelzoeker er bij jou uit kan zien.",
  },
  {
    slug: "occasions-website",
    naam: "Website voor je autobedrijf",
    icon: "car",
    kort: "Je occasions online met zoeken, filteren en een aanvraag per auto. Je voegt zelf auto's toe in de backend.",
    metaTitle: "Website voor je autobedrijf met occasionvoorraad | MegaOnline.io",
    metaDescription:
      "Een website voor je autobedrijf met je occasions erop. Auto's zelf toevoegen in de backend, zoeken en filteren op merk, prijs en bouwjaar. Per auto vraagt een bezoeker een proefrit of inruilprijs aan.",
    serviceType: "Websites voor autobedrijven met occasionvoorraad",
    eyebrow: "Website voor je autobedrijf",
    h1: ["Je occasions online, zo makkelijk als ", "een auto toevoegen."],
    lead: "Een auto binnen, foto's maken, gegevens invullen en hij staat online. Op een website voor je autobedrijf zoeken bezoekers op merk, prijs en bouwjaar en vragen ze per auto een proefrit of inruilprijs aan.",
    ticks: [
      "Auto's zelf toevoegen in de backend",
      "Zoeken en filteren op merk, prijs en bouwjaar",
      "Proefrit en inruil aanvragen per auto",
    ],
    probleemKop: ["Je voorraad staat overal, behalve op ", "je eigen site."],
    probleemIntro:
      "Veel autobedrijven verwijzen voor hun voorraad naar een groot autoplatform. Daar staat jouw auto tussen die van de concurrent.",
    problemen: [
      {
        t: "Bezoekers naar een platform",
        p: "De knop 'bekijk onze voorraad' stuurt mensen naar een site vol andere aanbieders.",
      },
      {
        t: "Voorraad bijwerken is gedoe",
        p: "Een verkochte auto blijft online staan omdat bijwerken te veel moeite kost.",
      },
      {
        t: "Aanvragen zonder context",
        p: "Een mail met 'is die auto nog beschikbaar?' zonder te weten welke auto.",
      },
    ],
    functiesKop: ["Wat er op je autosite ", "kan."],
    functiesIntro:
      "We hebben eerder een website met occasionvoorraad gebouwd voor een autobedrijf. Die ervaring nemen we mee. We richten het in op hoe jij werkt.",
    functies: [
      {
        icon: "upload-cloud",
        t: "Auto's zelf toevoegen",
        p: "Een eenvoudig formulier in WordPress voor merk, model, kilometers, prijs en foto's.",
      },
      {
        icon: "filter",
        t: "Zoeken en filteren",
        p: "Op merk, model, prijs, bouwjaar, brandstof en transmissie.",
      },
      {
        icon: "car",
        t: "Pagina per auto",
        p: "Grote foto's, alle specificaties en een duidelijke prijs, goed op mobiel.",
      },
      {
        icon: "calendar-check",
        t: "Proefrit aanvragen",
        p: "Per auto een aanvraag, zodat je meteen weet om welke auto het gaat.",
      },
      {
        icon: "refresh-cw",
        t: "Inruil en financiering",
        p: "Een inruilformulier met kenteken en een indicatie van het maandbedrag.",
      },
      {
        icon: "tag",
        t: "Verkocht of gereserveerd",
        p: "Met één klik een label op de auto, of hem offline halen.",
      },
    ],
    stappenKop: ["Van binnengekomen auto tot ", "aanvraag."],
    stappen: [
      {
        t: "Auto toevoegen",
        p: "Je vult de gegevens in en uploadt de foto's. Hij staat direct online.",
      },
      { t: "Bezoeker zoekt", p: "Op merk, prijs of bouwjaar. Hij vindt jouw auto op jouw site." },
      {
        t: "Aanvraag per auto",
        p: "Een proefrit, inruil of vraag, met de auto er automatisch bij.",
      },
      {
        t: "Verkocht",
        p: "Je zet hem op verkocht. De pagina blijft of gaat offline, zoals jij wilt.",
      },
    ],
    voorWieKop: "Voor wie dit werkt.",
    voorWieTekst:
      "Een website met eigen voorraadbeheer loont voor elk bedrijf dat voertuigen of machines verkoopt. Bijvoorbeeld:",
    voorWie: [
      "Occasiondealers en autobedrijven",
      "Garages met een kleine voorraad",
      "Bedrijfswagen- en busdealers",
      "Camper- en caravandealers",
      "Motor- en scooterdealers",
      "Handelaren in heftrucks en machines",
    ],
    faq: [
      {
        q: "Kan ik mijn voorraad koppelen aan een autoplatform of voorraadsysteem?",
        a: "Vaak wel. Veel voorraadsystemen en platforms bieden een koppeling of export. Dan hoef je een auto maar één keer in te voeren. Wat bij jouw systeem kan, zoeken we vooraf uit.",
      },
      {
        q: "Hoe snel staat een nieuwe auto online?",
        a: "Direct nadat je hem opslaat. Het formulier in de backend is zo opgezet dat je een auto in een paar minuten toevoegt, ook vanaf een tablet.",
      },
      {
        q: "Kunnen bezoekers op kenteken gegevens ophalen voor inruil?",
        a: "Dat kan met een koppeling met een kentekendienst. De bezoeker vult zijn kenteken in en merk, model en bouwjaar worden automatisch ingevuld.",
      },
      {
        q: "Helpt een eigen voorraad op mijn site bij Google?",
        a: "Ja. Elke auto is een eigen pagina met merk, model en plaats. Mensen die zoeken op een specifiek model in jouw regio, kunnen zo direct op jouw site uitkomen.",
      },
      {
        q: "Wat kost een website voor mijn autobedrijf?",
        a: "Dat hangt af van de omvang van je voorraad en de koppelingen die je wilt. Na de gratis website scan weet je wat bij jou past en wat het kost.",
      },
    ],
    gerelateerd: ["winkelzoeker", "productconfigurator", "verhuursysteem"],
    eindKop: "Je voorraad op je eigen website, niet tussen die van de concurrent.",
    eindTekst:
      "Vraag een gratis website scan aan. We kijken naar je huidige website en laten zien hoe je voorraad er online uit kan zien.",
  },
];

export function maatwerkBySlug(slug: string): MaatwerkFunctie | undefined {
  return MAATWERK.find((f) => f.slug === slug);
}

export function maatwerkPad(slug: string): string {
  return `${MAATWERK_PAD}/${slug}`;
}
