# Tilgængelighedsaudit af portfolioet

## 1. Samlet vurdering

Auditten omfatter de syv lokale HTML-sider og deres fælles navigation, sidefod, projektkort og kontaktveje. Udgangspunktet havde blandt andet springlink, synligt fokus, semantiske overskrifter, billedalternativer, understøttelse af reduceret bevægelse og en navngivet succesdialog. De væsentligste fund var skjult vandret menuoverløb ved ændret tekst, formularfejl uden vedvarende forklaringer ved felterne, midlertidigt tab af sendeknappens fokus og en skudliste, som seende brugere kun kunne læse i et billede. Filmen havde indbrændte undertekster, men ingen læsbar transskription på siden.

WCAG 2.2 er den normative reference. Kravet om én beskrivende `h1` og danske brugerbeskeder er også projektkonventioner. Betjening med reduceret bevægelse er et udtrykkeligt projektkrav. WCAG AA kræver under relevante betingelser, at automatisk bevægelse kan standses, jf. 2.2.2. Uafhængig skærmlæser- og medietest er stadig relevant for en endelig vurdering. [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [W3C Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/), [ARIA APG](https://www.w3.org/WAI/ARIA/apg/).

## 2. Status pr. side

De lokale tests brugte filstierne nedenfor på en midlertidig HTTP-server. Sitemap, canonical-URL’er og JSON-LD bruger den offentlige base `https://muchardtdesign.dk/Portfolio-1.semester/1.semester-eksamen_Portfolio-hjemmeside-main/` med samme filnavne. Testen gjaldt den lokale version.

| Side | Lokal sti | Oprindelige fund og udførte rettelser | Status efter rettelse |
|---|---|---|---|
| Forside | `/index.html` | Menuen havde skjult overløb. Tilføjet sprogmarkering på engelske nøgleord. | Menu, springlink og animationens indstilling kontrolleret. Fælles opfølgninger nedenfor. |
| Om mig | `/om-mig.html` | Fælles menu- og navneproblemer. | Lokal side og tastaturvej kontrolleret. YouTube-linket fører til en kanal, hvis afspilning og mediealternativer ikke indgår i lokal verifikation. |
| Portfolio | `/portfolio.html` | Fælles menu- og navneproblemer. | Alle tre projektkort åbnet med tastatur fra siden. Fælles opfølgninger nedenfor. |
| Kontakt | `/kontakt.html` | Vedvarende feltfejl og stabilt fokus under afsendelse manglede. Fælles rettelser af menu og linknavne. | Validering, afvisning, netværksfejl, succes, lukning og fokusretur kontrolleret lokalt uden live-afsendelse. |
| Halloween i Kulturhuset | `/projekt-halloween.html` | Fælles menu- og navneproblemer. Tekst og billedalternativer beskriver forskellen mellem før- og efterbilleder. | Lokal side og tastaturvej kontrolleret. Det særskilte Halloween-site er uden for de syv sider. |
| BilligStyling | `/projekt-billigstyling.html` | Fælles fund, skudliste som billede for seende brugere, ingen læsbar filmtransskription og svagt synligt fokus ved den indbyggede afspiller. | HTML-tabel, tastaturrulning og transskriptionskontrol testet. Mediets lyd og lysglimt kræver særskilt opfølgning. |
| GoGreeny | `/projekt-gogreeny.html` | Fælles fund og to umarkerede engelske udtryk. | Lokal side og tastaturvej kontrolleret. De fem designskærme er statiske illustrationer med danske alternativer. |

Der blev ikke fundet visuelle brødkrummer, indlejrede prototyper eller CV-/dokumentdownloads på de syv sider. Projektlinks til eksterne destinationer og sociale platforme blev registreret som links. Tredjepartssiders funktioner og indhold indgår ikke i den lokale verifikation.

## 3. Rettelser og verifikation

| Rettelse | Barriere og brugerkonsekvens | Løsning og kriterier | Verifikation |
|---|---|---|---|
| Fælles hovedmenu og springlink | Skjult vandret rulning kunne skære menuen af. Springlinket fandtes allerede. | Menupunkter kan ombryde uden at ændre DOM-rækkefølgen. Linket hedder »Gå til hovedindhold« på alle sider. 1.4.4, 1.4.10, 1.4.12 og 2.4.1. | Chrome-måling ved seks bredder og ændret tekstafstand. Første Tab og Enter flyttede fokus til `main` på alle syv sider. |
| Fælles linknavne | Det tilgængelige navn for logolinket udelod den synlige tagline, og identiske sociale links blev navngivet forskelligt. | Logolinkets navn inkluderer begge synlige tekstlinjer og formålet. Sociale links har ens danske navne. 2.5.3 og 3.2.4. | Kodegennemgang og Chromes tilgængelighedstræ. |
| Sprogmarkering | Udvalgte engelske udtryk arvede dansk udtale. | `lang="en"` for udvalgte udtryk på forsiden og GoGreeny. 3.1.2. | Sprogmarkering kontrolleret i DOM. |
| Formularfejl | Browserens egne valideringsbeskeder blev ikke stående ved felterne. Tastaturfokus blev kortvarigt væk under anmodningen. | Synlig påkrævet-markering, dansk feltvejledning, `aria-invalid` og `aria-describedby` ved fejl, fokus på første fejl samt live-status. Sendeknappen bevarer fokus og bruger `aria-disabled` med en JavaScript-spærring mod samtidige forsøg. Alternativ e-mail vises også, hvis JavaScript er slået fra. 2.4.3, 3.3.1–3.3.3, 4.1.2 og 4.1.3. | Udfyldning og svar simuleret i Chrome. Kontrolleret med Enter, Escape og mellemrum. Feltværdier bevaret ved fejl og tømt efter succes. |
| Film og afspiller | Dialog og væsentlige handlinger var bundet til filmen. Fokus omkring browserens afspiller var mindre tydeligt. | Dansk transskription i `details`, baseret på indbrændte undertekster og stikprøver af billederne. Beskrivelsen omfatter også racerbilens lyd, som er angivet i filmen. Synlig omridsmarkering omkring afspilleren ved fokus. 1.2.3 og 2.4.7. | Visuel gennemgang af filmsekvenser og tekst. Transskriptionen åbnet med mellemrum. Tastatur og fokus inspiceret. Den endelige lyds fuldstændighed er ikke bekræftet. |
| Skudliste | Skærmlæsere havde adgang til en separat tabel, mens seende brugere fik en lille, rasteriseret kopi. | Browseren viser den semantiske HTML-tabel med række- og kolonneoverskrifter. Ved smal visning ruller kun tabellens afgrænsede område, som kan fokuseres fra tastaturet. 1.3.1, 1.4.5, 1.4.10 og 2.1.1. | Chrome viste fem rækker og syv kolonner. Højre piletast flyttede tabellen. Sidens ydre bredde blev kontrolleret. |

Figma blev læst som visuel reference ved 390 og 1440 px for forsiden, Kontakt og BilligStyling. Sidernes eksisterende layout er udgangspunktet. Kontaktfelterne har bevaret placering og rækkefølge. BilligStyling har fået transskriptionskontrollen ved introduktionen og den læsbare skudliste på billedets tidligere plads. Den statiske Figma-visning var reference for placeringen, og prototypens videoafspilning blev også gennemgået.

Brugerens skærmbillede af skudlistens handlingskolonne er efterfølgende brugt til at præcisere billedbeskrivelsen i transskriptionen. De visuelle handlinger kan læses sammen med replikkerne i deres rækkefølge på siden.

## 4. Evaluering af WCAG 2.2 niveau A og AA

**Status:** ✅ Verificeret opfyldt i den beskrevne kontrol · ⚠️ Delvist opfyldt · ❌ Ikke opfyldt · ➖ Ikke verificeret · N/A Ikke relevant. »Alle« dækker samtlige syv sider. Sidereferencer i tabellen angiver, hvor kriteriet har konkret relevans. Kriterium 4.1.1 er udgået i WCAG 2.2.

| Kriterium | Niveau | Berørte sider | Resultat og evidens | Status |
|---|---|---|---|---|
| 1.1.1 Ikke-tekstligt indhold | A | Alle | Alle billeder har `alt`. Dekorative logoer har tomt alternativ ved siden af et tekstnavn. Sociale ikoner, projektillustrationer og et udvalg af komplekse billeder er gennemgået. Fuld ækvivalens for alle detaljer i projektbilleder og personakort er ikke verificeret. | ➖ Ikke verificeret |
| 1.2.1 Forudindspillet lyd eller video alene | A | Alle | Ingen selvstændig lyd eller lokal video uden lyd i omfanget. BilligStyling har både billede og lyd. | N/A |
| 1.2.2 Undertekster til forudindspillet medie | A | BilligStyling | Indbrændte danske undertekster dokumenterer de gennemgåede replikker og racerbilslyden. Synkronisering, læsbarhed på hele klippet og alle informative lyde kræver kontrol mod lydsporet. | ➖ Ikke verificeret |
| 1.2.3 Synstolkning eller mediealternativ | A | BilligStyling | Ny transskription samler replikkernes tekst og væsentlige billedhandlinger. En fuld sammenligning med lyd og billede er udestående. | ⚠️ Delvist opfyldt |
| 1.2.4 Undertekster til live-medier | AA | Alle | Ingen live-medier indlejret. | N/A |
| 1.2.5 Synstolkning til forudindspillet medie | AA | BilligStyling | Dialogen identificerer ikke alle handlinger, fx hånden, der vælger en bil. Der er tekstbeskrivelse på siden. Der er ikke en afspilbar version med synstolkning. | ❌ Ikke opfyldt |
| 1.3.1 Information og relationer | A | Alle | Landemærker, hierarki, lister, feltlabels og tabeloverskrifter gennemgået i kode og browser. | ✅ Verificeret opfyldt |
| 1.3.2 Meningsfuld rækkefølge | A | Alle | DOM og fokusrækkefølge gennemgået. Alternative kortgrupper på projektsiderne viser kun den relevante gruppe ved hvert breakpoint. | ✅ Verificeret opfyldt |
| 1.3.3 Sensoriske kendetegn | A | Alle | Instruktioner og navigation bruger tekst; fysisk retning og farve står ikke alene som nødvendig instruktion. | ✅ Verificeret opfyldt |
| 1.3.4 Orientering | AA | Alle | Ingen lås til orientering i CSS eller dokumenterne. Kontrolleret i Chrome ved både brede og smalle viewportforhold. | ✅ Verificeret opfyldt |
| 1.3.5 Identificér inputformål | AA | Kontakt | Navn og e-mail har relevante `autocomplete`-værdier. Beskedfeltet har intet standardiseret brugerdataformål i kriteriet. | ✅ Verificeret opfyldt |
| 1.4.1 Brug af farve | A | Alle | Aktiv menu og tekstlinks er understreget, og formularfeedback bruger synlige fejlbeskeder. | ✅ Verificeret opfyldt |
| 1.4.2 Lydstyring | A | BilligStyling | Filmen afspilles efter brugerens handling og har indbyggede lydkontroller. Øvrige sider starter ingen lyd. | N/A |
| 1.4.3 Kontrast for tekst | AA | Alle | Målte fælles farvepar og teksturbaggrunde opfylder 4,5:1. Læsbarhed og kontrast af indbrændte undertekster er udestående for hele filmen. | ➖ Ikke verificeret |
| 1.4.4 Tekstforstørrelse | AA | Alle | 200 % CSS-rodtekst blev afprøvet sammen med den smallere viewport. Ren browsertekstforstørrelse og alle visuelle tilstande er ikke afprøvet. | ➖ Ikke verificeret |
| 1.4.5 Billeder af tekst | AA | Projektsider | Skudlisten vises som markérbar og skalérbar HTML-tekst. Primære mockups og logoer viser væsentligt visuelt indhold. Der er en åben vurdering af, om alt selvstændigt informationsbærende indhold i personakortene fremgår som læsbar tekst. | ➖ Ikke verificeret |
| 1.4.10 Reflow | AA | Alle | Menu og side viste 0 px overløb ved 320 × 256 CSS-pixel. BilligStylings datatabel ruller i et selvstændigt område, fordi relationer mellem kolonner og rækker skal kunne læses. | ✅ Verificeret opfyldt |
| 1.4.11 Ikke-tekstlig kontrast | AA | Alle | Fælles kanter, mørkt fokus og centrale flader er inspiceret og paletten målt. Alle browserstyrede videotilstande og billedbaggrunde er ikke målt. | ➖ Ikke verificeret |
| 1.4.12 Tekstafstand | AA | Alle | W3C-værdier anvendt ved 320, 375, 768 og 1440 px. Ingen målt side- eller menuoverløb eller registreret tekstklip i testens udvalgte elementer. | ✅ Verificeret opfyldt |
| 1.4.13 Indhold ved hover eller fokus | AA | Alle | Ingen forfatterstyrede popovers eller hjælpebokse, der åbner ved hover eller fokus. Afspilningsikonet er del af afspilleren og modtager ikke selvstændigt fokus. | N/A |
| 2.1.1 Tastatur | A | Alle | Tab, Enter, mellemrum, Escape og piletast brugt for navigation, projekter, formular, dialog, transskription og tabel. Browserens mediekontrol har sin egen tastaturbetjening. | ✅ Verificeret opfyldt |
| 2.1.2 Ingen tastaturfælde | A | Alle | Fokus kunne forlade sidernes kontroller. Modalens tilsigtede fokushold ophører ved Escape eller knappen »Luk«. | ✅ Verificeret opfyldt |
| 2.1.4 Genveje med ét tegn | A | Alle | Ingen forfatterimplementerede enkelttegnsgenveje i scripts. | N/A |
| 2.2.1 Justerbar tidsbegrænsning | A | Alle | Ingen tid til udfyldning eller læsning. Netværks-timeout påvirker kun anmodningen, og felter bevares til et nyt forsøg. | N/A |
| 2.2.2 Pause, stop, skjul | A | Forside, BilligStyling | Forsidens loop har en stop/start-knap og starter i statisk tilstand ved reduceret bevægelse. Videoen starter på brugerens anmodning og kan sættes på pause. | ✅ Verificeret opfyldt |
| 2.3.1 Tre blink eller under tærsklen | A | BilligStyling | Billedstikprøver viser en kort lys effekt omkring 17 sekunder. Frekvens, areal, luminans og eventuelle røde blink er ikke målt. Den langsomme forsidebevægelse ændrer placering løbende uden blink i den gennemgåede CSS. | ➖ Ikke verificeret |
| 2.4.1 Spring over blokke | A | Alle | Tab gjorde springlinket synligt. Enter flyttede fokus direkte til `main-content`. | ✅ Verificeret opfyldt |
| 2.4.2 Sidetitler | A | Alle | Syv unikke og beskrivende titler. Titlerne er bevaret. | ✅ Verificeret opfyldt |
| 2.4.3 Fokusrækkefølge | A | Alle | Rækkefølge kontrolleret fra toppen. Formularen fokuserer første felt med fejl, og dialogen returnerer fokus. | ✅ Verificeret opfyldt |
| 2.4.4 Linkformål i kontekst | A | Alle | Projektkort, mail, navigation, kontekstlinks samt ikonlinks har beskrivende navne eller sammenhæng. | ✅ Verificeret opfyldt |
| 2.4.5 Flere måder | AA | Alle | Forsiden fungerer som oversigt med alle seks undersider. Om mig og Kontakt findes via den gentagne navigation i sidehoved og sidefod. Portfolio har eget link i indholdet, og projekterne nås via oversigt og relaterede kort. På undersider er logoet den eneste selvstændige måde, hvorpå sitet linker til forsiden. | ⚠️ Delvist opfyldt |
| 2.4.6 Overskrifter og labels | AA | Alle | Overskrifter og formularfelter beskriver indhold og formål. Én beskrivende `h1` pr. side er også verificeret som projektkonvention. | ✅ Verificeret opfyldt |
| 2.4.7 Synligt fokus | AA | Alle | Fokusmarkering kontrolleret ved tastaturrunder på smal visning. Den tilpassede videoknaps markering er på dens ikon. | ✅ Verificeret opfyldt |
| 2.4.11 Fokus må ikke være helt skjult | AA | Alle | Tastaturrunder viste fokuserede forfatterkontroller i viewporten. Kontaktmodalens fokus er synligt og baggrunden utilgængelig under åbning. | ✅ Verificeret opfyldt |
| 2.5.1 Pointerbevægelser | A | Alle | Links, knapper og transskription kræver ikke multipunkt- eller tegnede bevægelser. Tabellen kan rulles med tastatur eller scrollbar. | N/A |
| 2.5.2 Pointerannullering | A | Alle | Aktivering bruger standardlinks og `click`, herunder dialog og videoknap. Ingen aktivering på `pointerdown`. | ✅ Verificeret opfyldt |
| 2.5.3 Synlig tekst i tilgængeligt navn | A | Alle | Tilgængelige navne for logolink, knapper, kort og formularlabels er sammenholdt med den synlige tekst. | ✅ Verificeret opfyldt |
| 2.5.4 Aktivering med bevægelse | A | Alle | Ingen funktion styres af enheds- eller brugerbevægelse. | N/A |
| 2.5.7 Trækbevægelser | AA | Alle | Ingen forfatterstyret funktion kræver træk. Rulleområdet kan betjenes med piletaster, og videoen bruger browserens egne kontroller. | N/A |
| 2.5.8 Størrelse på mål | AA | Alle | DOM-måling ved 320 px. De målte link- og knapfelter under 24 px i højden er tekstlinks i løbende indhold. Browserstyrede videokontroller har særskilt undtagelse. | ✅ Verificeret opfyldt |
| 3.1.1 Sidens sprog | A | Alle | Alle dokumenter har `lang="da"`. | ✅ Verificeret opfyldt |
| 3.1.2 Sprog for dele af siden | AA | Forside, GoGreeny | Tydelige engelske nøgleord og udtryk er angivet i HTML. Egennavne og almindeligt anvendte fagudtryk er undtaget efter kontekst. | ✅ Verificeret opfyldt |
| 3.2.1 Ved fokus | A | Alle | Fokus udløser ikke navigation eller formularafsendelse. Nøgleordsbevægelsen kan sættes på pause ved fokus. | ✅ Verificeret opfyldt |
| 3.2.2 Ved indtastning | A | Kontakt, BilligStyling, Forside | Indtastning sender ikke automatisk formularen. Video, motion og transskription ændrer tilstand ved udtrykkelig aktivering. | ✅ Verificeret opfyldt |
| 3.2.3 Ensartet navigation | AA | Alle | Fælles menupunkter og sidefod har samme relative rækkefølge. Hovednavigation kan bruges uden JavaScript. | ✅ Verificeret opfyldt |
| 3.2.4 Ensartet identifikation | AA | Alle | Gentagen navigation, springlink og sociale links er navngivet ensartet. | ✅ Verificeret opfyldt |
| 3.2.6 Ensartet hjælp | A | Alle | Den gennemgående kontaktadresse og Kontakt-linket har samme relative placering i sidefoden. | ✅ Verificeret opfyldt |
| 3.3.1 Identifikation af fejl | A | Kontakt | Tomme felter og ugyldig e-mail får vedvarende tekstfejl, som er knyttet til det pågældende felt. | ✅ Verificeret opfyldt |
| 3.3.2 Labels eller instruktioner | A | Kontakt | Synlige og tilknyttede labels angiver, at felterne er påkrævede. | ✅ Verificeret opfyldt |
| 3.3.3 Forslag ved fejl | AA | Kontakt | Manglende værdier og forkert e-mailformat får konkrete rettelsesforslag. Netværksfejl bevarer værdier og giver en alternativ kontaktvej. | ✅ Verificeret opfyldt |
| 3.3.4 Forebyggelse af alvorlige fejl | AA | Kontakt | Almindelige beskeder ændrer ikke allerede lagrede brugerdata og gennemfører ingen finansiel transaktion eller juridisk forpligtelse. | N/A |
| 3.3.7 Redundant indtastning | A | Kontakt | Ét formulartrin. Felter bevares ved afvisning og netværksfejl. Der skal ikke indtastes den samme oplysning på flere trin. | N/A |
| 3.3.8 Tilgængelig autentifikation | AA | Alle | Ingen brugerlogin. GoGreenys login er en illustration. | N/A |
| 4.1.2 Navn, rolle, værdi | A | Alle | Browsertræ og DOM er gennemgået for landemærker, links, overskrifter, feltlabels, dialog, video og tilstandsmarkering. | ✅ Verificeret opfyldt |
| 4.1.3 Statusbeskeder | AA | Kontakt | Statusregion og feltreferencer er kontrolleret i browserens tilgængelighedstræ og DOM. Oplæsning af beskederne med en skærmlæser er udestående. | ➖ Ikke verificeret |

## 5. Testresultater

Før/efter blev kørt lokalt med Chrome og DevTools Protocol i separate browserprofiler. Baseline var en lokal kopi af Git-udgangspunktets kode med de samme lokale assets. Der blev gemt viewportbilleder ved 375 og 1440 px for alle syv sider og ekstra billeder ved Figma-bredderne 390 og 1440 px for de visuelt ændrede områder. Screenshot- og DOM-kontroller supplerer hinanden. Det lokale testmateriale ligger i Windows’ midlertidige mappe `%TEMP%/portfolio-a11y-audit`.

Den afsluttende auditkontrol fandt 69 gyldige interne side- og fragmentlinks samt 61 gyldige lokale ressourcereferencer inklusive videoens downloadlink. To interne links i forsidens introduktion blev efterfølgende fjernet efter brugerens ønske. Der var ingen registrerede JavaScript-fejl ved auditkontrollen. Titler og metabeskrivelser var unikke, og sidernes titler, metadata, canonical-URL’er og JSON-LD var identiske med udgangspunktet. Canonical-URL’erne matchede sitemap. Dette var en kontrol af den lokale kode og browserindlæsning.

| Kontrol | Før | Efter |
|---|---|---|
| Hovedmenu ved 320, 375, 768, 1024, 1440 og 1920 CSS-pixel | 3 px skjult overløb ved 320 px. Øvrige bredder målt uden menuoverløb. | 0 px i menuen og på siden ved alle seks bredder på alle syv sider. |
| Tekstafstand (linjehøjde 1,5, afsnitsafstand 2 em, bogstaver 0,12 em, ord 0,16 em) | Menuoverløb på 77 px ved 320 px og 50 px ved 375 px. | 0 px menu- eller sideoverløb ved 320, 375, 768 og 1440 px. |
| Reflow ved 320 × 256 CSS-pixel | Menuen måltes med overløb. | Ingen vandret rulning i selve siden. Tabellen har eget rulleområde. |
| 200 % CSS-rodtekst ved 640 CSS-pixel | 34 px menuoverløb. | 0 px menu- og sideoverløb. Browserens særskilte tekstzoom er Ikke målt. |
| Tastatur og fokus | Springlink virkede. Kontaktknappens fokus forsvandt under den lokale anmodning. Skudlisten kunne ikke fokuseres af en seende tastaturbruger. | Springlink og fokusmål kontrolleret på alle syv sider. Formularen og begge lukkeveje gennemført. Transskription og tabelrulning fungerede med tastatur. |
| Kontaktformular | Indbyggede fejlbeskeder. Simuleret succes og afvisning fungerede. | Tom formular og ugyldig adresse stoppede afsendelse. Simuleret afvisning og netværksfejl bevarede tre felter. Gentagen Enter med afventende svar gav én anmodning. Simuleret succes åbnede dialog, tømte felter og returnerede fokus efter lukning. Web3Forms-adressen var blokeret under testen. |
| Reduceret bevægelse | Forsiden havde stop/start og en statisk reduceret tilstand. | Samme adfærd kontrolleret. Brugeren kan stadig aktivere animationen eksplicit. |
| HTML-validering | Forsiden og kontaktsiden var ikke dokumenteret i den oprindelige audit. | Alle syv HTML-sider er efterfølgende valideret med Nu HTML Checker uden fejl eller advarsler. |
| CSS-validering | Ikke målt i den oprindelige audit. | `css/style.css` er valideret med W3C CSS Validator som CSS Level 3 + SVG uden fejl. |
| Lighthouse Accessibility, mobil og desktop | Ikke målt | Ikke målt. Der blev ikke fundet en kørbar lokal Lighthouse-installation til før/efter-testen. |
| axe-core, efter sværhedsgrad | Ikke målt | Ikke målt. Der blev ikke fundet en lokal axe-core-installation. |
| Skærmlæser | Ikke målt | Ikke målt. Der var ingen verificerbar skærmlæserkørsel i det anvendte testmiljø. Chromes tilgængelighedstræ blev inspiceret særskilt. |

Farverne i den eksisterende palet er bevaret. Beregnet før og efter i sRGB med forgrund `#372c27`: creme `#fffef2` **13,34:1**, knap `#f2ba58` **7,69:1**, hvid `#ffffff` **13,53:1** og massiv blå `#d9ebf0` **11,01:1**. Ved sampling af den lokale WebP-tekstur med CSS’ cremeoverlay var laveste beregnede forhold **9,67:1**, og med det gennemskinnelige blå kortlag **10,46:1**. Beregningen inkluderer de sammensatte farver, som teksten står på. Filmens indbrændte tekst og native kontroller er Ikke målt.

## 6. Ændrede filer

- `css/style.css` — navigationens ombrydning, formularfeedback, afspillerens fokusmarkering samt transskription og skudliste.
- `js/contact.js` — feltvalidering, status og fokus ved afsendelse.
- `index.html` — sprogmarkering, fælles tekster og fjernelse af to links i introduktionen.
- `kontakt.html` — labels, plads til fejlbeskeder, kontaktvej ved deaktiveret JavaScript og fælles tekster.
- `projekt-billigstyling.html` — transskription, synlig skudliste og fælles tekster.
- `projekt-gogreeny.html` — sprogmarkering og fælles tekster.
- `om-mig.html`, `portfolio.html` og `projekt-halloween.html` — fælles linknavne og springlinks.
- `ACCESSIBILITY_REPORT.md` — denne rapport.

## 7. Resterende manuel verifikation og forbedring

| Prioritet | Side og kriterier | Åbent punkt og konkret kontrol |
|---|---|---|
| Høj | BilligStyling · 1.2.5 | Producer en dansk synstolket version eller et tilgængeligt særskilt spor. Afspil uden at se skærmen, og kontrollér, at valg af bil, nærbilleder, handling og slutlogo forstås, uden at beskrivelserne overskygger dialog og vigtig lyd. Redigering af det originale arbejde kræver godkendelse. |
| Høj | BilligStyling · 2.3.1 | Mål lysglimtet omkring 17 sekunder og øvrige hurtige klip med et egnet, lokalt værktøj. Sammenhold antal ændringer pr. sekund, areal og røde blink med WCAG-tærsklerne. |
| Middel | BilligStyling · 1.2.2, 1.2.3, 1.4.3, 1.4.11 | Afspil den færdige film med lyd og undertekster på mobil og desktop. Sammenhold alle replikker, lyde og billedhandlinger med transskriptionen. Kontrollér synkronisering, overlap med logo og afspillerlinje og tydelig kontrast. Tilføj et valgbart tekstspor ved dokumenteret behov. Den eksisterende VTT-fil har kun filhoved og indgår ikke i afspilleren. |
| Middel | Alle, især Kontakt og BilligStyling · 1.3.1, 2.4.7, 4.1.3 | Test med dansk stemme i fx NVDA og en mobil skærmlæser. Navigér efter landemærker, udløs formularfejl og svar, åbn og luk dialogen og kontrollér, at feltbeskeder, fokusretur og tabellens række- og kolonneoverskrifter annonceres. |
| Middel | Alle · 1.4.4, 1.4.10 og 1.4.12 | Gentag i en normal browser med 200 % ren tekstforstørrelse og 400 % browserzoom. Gennemfør tastaturruter, formular og tabel i de forstørrede tilstande. Gentag med enhedsvending på en fysisk telefon. |
| Middel | BilligStyling, GoGreeny og Halloween · 1.1.1 og 1.4.5 | Åbn hver original projektillustration ved fuld opløsning. Sammenhold meningsbærende detaljer med HTML. Tilføj identificerede mangler som synlig beskrivelse med billedet bevaret som reference. |
| Lav | Forside, Om mig og Kontakt · 2.4.5 | Afklar en selvstændig anden vej til forsiden, Om mig og Kontakt. Ved en godkendt navigationsændring testes de ekstra veje særskilt fra den gentagne navigation. |
| Lav | Om mig og Halloween · Eksternt indhold | YouTube-kanalen og det særskilte Halloween-site blev ikke vurderet som del af de syv sider. Åbn dem separat og kontrollér videoernes undertekster og betjening, hvis deres indhold skal indgå i en udvidet audit. |

## 8. Konklusion

De syv lokale sider er gennemgået. Hovedmenuen fungerer nu uden skjult sideværts rulning i de testede visninger, formularen giver vedvarende feedback, og filmens danske transskription og skudliste kan bruges med tastatur. Der erklæres ikke fuld WCAG 2.2 AA-overensstemmelse. Særligt synstolkning, blinkmåling, komplette mediealternativer og faktisk skærmlæseradfærd er udestående.
