const fs = require("node:fs");
const path = require("node:path");

const sitemapFile = "sitemap.xml";
const robotsFile = "robots.txt";
const homePage = "index.html";

function read(file) {
    return fs.readFileSync(path.join(__dirname, file), "utf8");
}

function productionBase(value) {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash
        || !url.hostname.includes(".") || /(?:^|\.)(?:example|localhost|test|invalid)$/.test(url.hostname)
        || /^\d+\.\d+\.\d+\.\d+$/.test(url.hostname) || /[&<>"']/.test(url.pathname)
        || ["/example.com/", "/example.net/", "/example.org/"].includes("/" + url.hostname + "/")) {
        throw new Error("Angiv en bekræftet offentlig HTTPS-adresse, eventuelt med en undermappe.");
    }

    return url.href.endsWith("/") ? url.href : url.href + "/";
}

function update() {
    const sitemap = read(sitemapFile);
    const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
    const home = urls.find((url) => url.endsWith("/" + homePage));
    if (!home) {
        throw new Error("Forsiden mangler i sitemap.xml.");
    }

    const currentBase = home.slice(0, -homePage.length);
    const [option, ...extra] = process.argv.slice(2);
    if (!option || extra.length) {
        throw new Error("Brug node update-seo-url.cjs --check eller angiv den bekræftede HTTPS-basisadresse.");
    }
    const nextBase = productionBase(option === "--check" ? currentBase : option);
    const robots = read(robotsFile);
    if (!robots.split(/\r?\n/).includes("Sitemap: " + currentBase + sitemapFile)) {
        throw new Error("Sitemap-adressen i robots.txt stemmer ikke med sitemap.xml.");
    }

    const files = new Map([
        [sitemapFile, sitemap.replaceAll(currentBase, nextBase)],
        [robotsFile, robots.replace("Sitemap: " + currentBase, "Sitemap: " + nextBase)]
    ]);

    for (const url of urls) {
        const file = url.slice(currentBase.length);
        if (!url.startsWith(currentBase) || !/^[a-z0-9-]+\.html$/.test(file)) {
            throw new Error("Uventet sideadresse i sitemap.xml: " + url);
        }

        const markup = read(file);
        const headEnd = markup.indexOf("</head>");
        const head = markup.slice(0, headEnd);
        if (headEnd < 0 || !head.includes('<link rel="canonical" href="' + url + '">')
            || !head.includes('<meta property="og:url" content="' + url + '">')) {
            throw new Error("Canonical eller Open Graph-adressen stemmer ikke for " + file);
        }
        files.set(file, head.replaceAll(currentBase, nextBase) + markup.slice(headEnd));
    }

    if (option !== "--check" && currentBase !== nextBase) {
        for (const [file, content] of files) {
            fs.writeFileSync(path.join(__dirname, file), content, "utf8");
        }
    }

    console.log("Kontrolleret SEO-basisadresse: " + nextBase);
}

try {
    update();
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}
