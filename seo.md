# SEO før offentliggørelse

Portfolioet har syv statiske HTML-sider. Crawlere kan læse metadata og indhold direkte fra HTML. Filerne kan serveres uden et build.

## Produktionsadresse

Portfolioet skal ligge i `/public_html/Portfolio-1.semester/1.semester-eksamen_Portfolio-hjemmeside-main/` på Simply.com. Den konfigurerede SEO-basisadresse er `https://muchardtdesign.dk/Portfolio-1.semester/1.semester-eksamen_Portfolio-hjemmeside-main/`. Kør kontrollen med Node.js fra projektmappen.

```powershell
node update-seo-url.cjs --check
```

Hvis uploadmappen eller domænet ændres, kan du give den nye HTTPS-basisadresse som argument til `node update-seo-url.cjs`. Scriptet læser den nuværende basisadresse fra forsiden i `sitemap.xml` og opdaterer sitemap, `robots.txt` og SEO-adresserne i HTML-sidernes `head`. Forsidens canonical bruger `index.html`, som også er målet for de eksisterende links til forsiden.

## Kontrol på det offentlige websted

- Upload de syv HTML-filer, mapperne `assets`, `css` og `js` samt `sitemap.xml` til `/public_html/Portfolio-1.semester/`. Dokumentation og opdateringsscript bruges lokalt.
- Tilføj sitemaplinjen fra projektets `robots.txt` til domænets `/public_html/robots.txt`. Bevar eventuelle eksisterende regler for de andre projekter på domænet.
- Kontrollér HTTPS, faktiske HTTP-statuskoder og eventuelle `X-Robots-Tag`-headere. Sørg for, at prøveudgaver kun er tilgængelige for de tiltænkte læsere. `robots.txt` styrer crawling.
- Kontrollér på hostingen, at HTML, CSS, JavaScript og XML komprimeres, og at billeder og skrifttyper kan caches. Brug en cachelevetid, der passer til, at filer kan blive opdateret på samme adresse.
- Kontrollér delingsbilledet på de tjenester, hvor portfolioet skal deles. Verificér domænet i Google Search Console og indsend `sitemap.xml`, når de kanoniske adresser virker.

Ved ændringer i en sides titel eller beskrivelse skal sidens Open Graph- og X-felter afspejle det samme indhold. Opdatér også beskrivelsen i sidens JSON-LD, hvis indholdet ændres.
