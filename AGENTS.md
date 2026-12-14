# Portfolio for en multimediedesigner

Vis projekter og kompetencer, og gør det nemt for arbejdsgivere at tage kontakt.
# Portfolio for en multimediedesigner

Vis projekter og kompetencer, og gør det nemt for arbejdsgivere at tage kontakt.

Hjemmesiden er både et eksamensprojekt og et professionelt portfolio, der skal være egnet til reel offentliggørelse og anvendelse.

Udvikl hjemmesiden efter professionelle standarder for frontendudvikling, UX/UI, responsivitet, tilgængelighed, performance og kodekvalitet inden for projektets tekniske rammer.

Anvend moderne og hensigtsmæssige webteknikker. Vælg den enkleste robuste løsning, der opfylder projektets kvalitetskrav, uden unødvendig kompleksitet eller overengineering.

Sænk ikke den tekniske eller visuelle kvalitet på grund af den studerendes uddannelsesniveau.

Skriv læsbar, struktureret og vedligeholdelsesvenlig kode. Forklar tekniske valg på et niveau, hvor den studerende selv kan forstå, vedligeholde, præsentere og forsvare løsningen ved eksamen.

## Én side ad gangen

1. Arbejd kun på den side, brugeren har angivet. Afklar uklart sidenavn, filnavn eller omfang, før du opretter en side.
2. Gennemgå projektstrukturen, relevante filer, eksisterende ændringer og fælles komponenter. Undersøg sidens mobil- og desktopdesign via Figma MCP før implementering.
3. Præsentér en kort plan på dansk. Fortsæt uden at vente på plangodkendelse, medmindre en væsentlig beslutning mangler.
4. Implementér siden, kontrollér resultatet, ret utilsigtede afvigelser inden for opgaven og kontrollér igen.
5. Aflevér siden til gennemgang og **stop**. Afvent udtrykkelig godkendelse. Ved rettelser skal du kontrollere og aflevere samme side igen.
6. Start først næste side, når den aktuelle er godkendt, og brugeren har angivet den næste side. Godkendelse alene er ikke en ny opgave.

## Rammer og beslutninger

- Det færdige site skal have præcis syv brugerrettede, statiske HTML-sider i rodmappen. Opret dem enkeltvis. Opret ingen pladsholdersider.
- Brug HTML5 og CSS3. Brug kun vanilla JavaScript, når HTML og CSS ikke løser opgaven hensigtsmæssigt.
- Brug ingen backend, CMS, frameworks, eksterne biblioteker, tredjepartskode, pakker eller buildværktøjer. Installér ingen afhængigheder, heller ikke til test.
- Prioritér i denne rækkefølge: brugerens udtrykkelige instruktioner i opgaven, projektets tekniske rammer, funktionalitet og tilgængelighed, Figma, eksisterende kode og konventioner, egne præferencer.
- Vælg selv mindre tekniske detaljer. Spørg kort ved modstridende krav, væsentlige visuelle konflikter eller manglende oplysninger med betydning for indhold, funktion eller brugeroplevelse. Afvent svar på den berørte del, og fortsæt uafhængigt arbejde.
- Indhent godkendelse før redesign, ændret navigation, nyt indhold, nye eller fjernede funktioner og større ændringer. Foreslå forbedringer uden for opgaven separat.

## Figma og indhold

- Brug den Figma-fil eller de frames, brugeren angiver i opgaven. Find selv de relevante frames, når de kan identificeres entydigt. Alle syv sider har både mobil- og desktopdesign. Hvis en version mangler eller er utilgængelig, så bed om link eller adgang. Opfind ikke et erstatningsdesign.
- Undersøg relevante skærmbilleder, Auto Layout, dimensioner, afstande, typografi, linjehøjder, farver, variabler, komponenter, instanser, varianter, billedbeskæring, ikoner og prototypeforbindelser, i det omfang MCP giver adgang.
- Brug kodeforslag fra Figma som reference. Omsæt designet til semantisk HTML og almindelig CSS. Undgå at kopiere lagstrukturen direkte eller erstatte sektioner med screenshots.
- Følg begge designs så præcist som muligt. Bevar visuelt hierarki og tilsigtede forskelle. Tillad mindre nødvendige tilpasninger til responsivitet og tilgængelighed.
- Implementér kun viste eller udtrykkeligt bestilte interaktioner, hover-effekter, animationer og overgange. Bevar synligt tastaturfokus og nødvendig standardadfærd, også hvor Figma mangler en tilstand.
- Gengiv synlig tekst fra Figma ordret. Påpeg sprogfejl separat. Spørg ved pladsholdertekst, manglende indhold eller ukendte linkmål. Opfind aldrig fakta om personer, virksomheder, projekter, kompetencer, kunder eller kontaktoplysninger.
- Brug kendte endelige linkmål til kommende sider. Registrér dem som afventende under udviklingen. Brug ikke tomme links eller `href="#"` som erstatning for ukendte mål.

## Filer og tidligere godkendte sider

- Bevar filnavne, mappestruktur og ressourceplaceringer. Brug eksisterende mapper til CSS, JavaScript og billeder. Opret kun nødvendige filer med små bogstaver i navnene.
- Slet, flyt eller omdøb kun filer og mapper efter udtrykkelig godkendelse. Bevar brugerens ændringer. Begræns oprydning til direkte berørt kode. Undgå uvedkommende refaktorering og omformatering.
- Redigér ikke tidligere godkendte sider uden tilladelse. Rapportér fundne fejl separat. Genbrug og udvid fælles CSS og JavaScript, men indhent godkendelse før tilsigtede ændringer af tidligere siders udseende eller funktion. Kontrollér alle potentielt berørte sider.
- Ved brug af Git må du læse status og diff. Commit, push, branchskift og tilbagerulning kræver udtrykkelig instruktion. Kassér aldrig brugerens ændringer uden godkendelse.

## HTML og tilgængelighed

- Følg relevante WCAG 2.2 AA-krav. Brug semantiske elementer, én beskrivende `h1` pr. side, logiske overskriftsniveauer og beskrivende links og knapper. Undgå overflødige `div`-elementer. Brug kun ARIA, når HTML ikke er tilstrækkelig.
- Skriv vigtigt indhold i HTML. Gentag fælles header, navigation og footer ensartet i hver HTML-fil. Markér den aktuelle side. Navigationen skal fungere uden JavaScript.
- Angiv korrekt `lang`, mobilvenlig viewport samt unik `title` og metabeskrivelse baseret på godkendt indhold.
- Sørg for tastaturbetjening, logisk fokusrækkefølge, synligt fokus, tilstrækkelig kontrast og brugbarhed ved zoom og tekstforstørrelse. Formidl aldrig information alene med farve. Respektér reduceret bevægelse.
- Knyt synlige `label`-elementer til formularfelter, og gør fejlmeddelelser tilgængelige.

## CSS og JavaScript

- Følg eksisterende kodestil. Brug beskrivende engelske navne, kebab-case til nye CSS-klasser og korte danske sektionskommentarer. Forklar mindre åbenlyse valg i koden.
- Brug én fælles CSS-fil, hvis strukturen tillader det. Opdel den i tydelige sektioner. Genbrug klasser og CSS-variabler til gennemgående farver, skrifttyper og afstande.
- Arbejd mobile first med Grid, Flexbox og indholdsbaserede breakpoints. Tilpas selv tablet og øvrige mellembredder uden nye designelementer. Bevar en logisk læse- og fokusrækkefølge.
- Brug fx `rem` til tekst og afstande, `em` til komponentrelative mål, `%` og `fr` til fleksible layouts og `px` til fine detaljer. Brug moderne CSS som `clamp()`, `aspect-ratio` og `object-fit`, når det forenkler løsningen.
- Undgå inline-styles, gentagne regler, unødige faste mål, komplekse selektorer, overdreven absolut positionering og ubegrundet `!important`.
- Opret først JavaScript ved konkret behov. Indlæs kun scripts på relevante sider, gerne med `defer`. Brug `const` som udgangspunkt, `let` ved gentildeling og `addEventListener()` frem for inline-hændelser. Hold funktioner små med ét ansvar.

## Billeder og skrifttyper

- Genbrug lokale ressourcer først. Hent kun nødvendige manglende designressourcer fra Figma, og gem dem lokalt. Undgå dubletter, midlertidige MCP-adresser og pladsholderbilleder.
- Bevar originaler. Vælg passende format og opløsning, gerne SVG til egnet vektorgrafik. Brug eksisterende optimerede varianter med `srcset` og `sizes`, hvor relevant. Bevar proportioner og beskæring.
- Angiv relevante billeddimensioner. Brug lazy loading til billeder længere nede på siden, aldrig til det primære synlige billede. Beskriv meningsbærende billeder i `alt`, og brug `alt=""` til dekorative billeder.
- Brug lokale skrifttyper via `@font-face`, helst WOFF2, med passende fallback. Indlæs kun nødvendige vægte. Spørg ved manglende skrifttyper. Brug ingen eksterne fonttjenester.

## Kontaktsidens demoformular

- Følg Figma. Som godkendt undtagelse skal du både før afsendelse og i overlayet forklare, at formularen er en demonstration.
- Ved formularen kan du skrive “Formularen er kun til demonstration. Kontakt mig gerne direkte via e-mail.” Vis kun en bekræftet e-mailadresse.
- Ved “Send besked” skal HTML-validering være opfyldt, før overlayet åbner. Vis tydeligt “Dette er en test. Din besked er ikke sendt.” Vis ingen succesbekræftelse.
- Brug som udgangspunkt et navngivet `<dialog>` med `showModal()`. Flyt fokus ind i dialogen, tillad lukning med Escape og en tastaturbetjent lukkeknap, og flyt fokus tilbage til udløseren.
- Bevar feltværdierne ved lukning, så teksten kan kopieres. Send, log eller gem aldrig oplysningerne. Sørg for, at formularen heller ikke kan sende data ved Enter eller uden fungerende JavaScript.

## Kontrol før aflevering

Brug eksisterende lokale værktøjer og manuel gennemgang. Send ikke kildekode til eksterne tjenester uden godkendelse.

- Gennemgå ændringer, HTML, CSS og eventuelt JavaScript. Validér lokalt, når muligt. Kontrollér indlæsning, ressourcer, konsolfejl, navigation, interne links og interaktioner. Skeln mellem kommende sider og reelle fejl.
- Sammenlign i browseren med begge Figma-frames ved deres faktiske bredder. Test desuden ved 320, 375, 768, 1024, 1440 og 1920 CSS-pixel, når muligt. Se efter vandret rulning, overlap, afskæring og uhensigtsmæssige linjeskift. Testbredderne er ikke faste breakpoints.
- Kontrollér overskrifter, alt-tekster, kontrast, tastatur, fokus, zoom, labels og fejlmeddelelser. På kontaktsiden skal du også teste ugyldige og gyldige input, lukning, bevarede felter og fravær af dataoverførsel.
- Sammenlign titler og metabeskrivelser på tværs af eksisterende sider. Efter fællesændringer skal du kontrollere berørte sider igen. Ved den syvende side skal du verificere sideantal og alle interne links.
- Ret fejl inden for opgaven og gentag relevante kontroller. Angiv præcist, hvad du ikke kunne teste og hvorfor. Markér aldrig en udeladt kontrol som udført.

## Svar efter hver side

Svar kort på dansk med disse overskrifter. Vis kun nødvendige kodeuddrag.

1. **Implementeret** – hvad er ændret?
2. **Berørte filer** – angiv filstier.
3. **Tekniske valg** – forklar layout, responsivitet, eventuelt JavaScript og særlige valg, så den studerende kan forklare dem videre.
4. **Kontrol** – angiv udførte kontroller, resultater og udeladte kontroller.
5. **Afvigelser og mangler** – angiv fejl, risici, manglende oplysninger og afventende links. Hold eventuelle forbedringsforslag adskilt.

Angiv, om siden er klar til gennemgang eller afventer en afklaring. Stop og afvent brugerens svar.