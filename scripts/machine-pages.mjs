import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { load } from "cheerio";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";
import sharp from "sharp";

const escape = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const markdown = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced" });
markdown.use(gfm);
markdown.addRule("definitions", {
  filter: ["dt", "dd"],
  replacement: (content, node) => node.nodeName === "DT" ? "\n\n**" + content + "**\n" : " " + content + "\n",
});

async function shareCard(file, heading, logo) {
  await mkdir(path.dirname(file), { recursive: true });
  const title = await sharp({ text: {
    text: '<span foreground="#E8F0E9">' + escape(heading) + "</span>",
    font: "sans-serif bold 56", width: 1040, wrap: "word-char", rgba: true,
  } }).resize({ width: 1040, height: 330, fit: "inside", withoutEnlargement: true }).png().toBuffer();
  const brand = await sharp({ text: { text: '<span foreground="#66BB6A">Bloom Engine</span>', font: "sans-serif bold 32", rgba: true } }).png().toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#0D1A10" } })
    .composite([{ input: logo, left: 80, top: 72 }, { input: brand, left: 155, top: 85 }, { input: title, left: 80, top: 220 }])
    .png().toFile(file);
}

// Read the finished routes so translated pages, snippets and links share their HTML source.
export async function buildMachinePages({ dir }) {
  const dist = fileURLToPath(dir);
  const files = await readdir(dist, { recursive: true });
  const logo = await sharp(path.join(dist, "favicon.svg")).resize(56, 56).png().toBuffer();
  const entries = [];
  const docsAliases = [];
  const pages = new Map();
  for (const file of files.filter((f) => path.basename(f) === "index.html").sort()) {
    const $ = load(await readFile(path.join(dist, file), "utf8"));
    const canonical = $('link[rel="canonical"]').attr("href");
    if (!$("main").length) {
      if (/^[^/]+\/docs\/index\.html$/.test(file)) docsAliases.push(file.replace("/index.html", ".md"));
      continue;
    }
    if (!canonical) throw new Error("Missing canonical URL: " + file);
    const route = new URL(canonical).pathname;
    const alternates = $('link[hreflang]').map((_, el) =>
      `<xhtml:link rel="alternate" hreflang="${escape($(el).attr("hreflang"))}" href="${escape($(el).attr("href"))}"/>`
    ).get();
    entries.push(`<url><loc>${escape(canonical)}</loc>${alternates.join("")}</url>`);

    const main = $("main");
    const heading = main.find("h1").first().text().trim();
    const images = $('meta[property="og:image"]').attr("content");
    await shareCard(path.join(dist, new URL(images).pathname), heading, logo);
    const sections = main.find(".docs-section[id]").map((_, el) => ({
      title: $(el).find("h2").first().text(), url: canonical + "#" + $(el).attr("id"),
    })).get();

    // Copy widgets contain text meant for readers of the Markdown version, too.
    main.find("button[data-copy]").each((_, el) => {
      const value = $(el).attr("data-copy");
      if (value && !$(el).parent().text().includes(value)) $(el).before($("<pre>").append($("<code>").text(value)));
    });
    main.find("button, aside, script, style, svg, [aria-hidden=true]").remove();
    main.find("a[href], img[src]").each((_, el) => {
      const key = el.tagName === "a" ? "href" : "src";
      $(el).attr(key, new URL($(el).attr(key), canonical).href);
    });
    const body = markdown.turndown(main.html()).trim() + "\n";
    await writeFile(path.join(dist, route + ".md"), body);
    pages.set(route, { heading, canonical, body, sections, locale: $("html").attr("lang") });
  }

  const docs = pages.get("/docs");
  for (const alias of docsAliases) await writeFile(path.join(dist, alias), docs.body);
  const home = pages.get("/");
  await writeFile(path.join(dist, "index.md"), home.body);
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + entries.join("\n") + "\n</urlset>\n";
  await writeFile(path.join(dist, "sitemap.xml"), sitemap);
  await writeFile(path.join(dist, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: " + home.canonical + "sitemap.xml\n");
  const links = ["/for-agents", "/templates", "/docs"].map((route) => {
    const page = pages.get(route);
    return `- [${page.heading}](${page.canonical}.md)`;
  });
  const comparisons = new Map();
  for (const [route, page] of pages) {
    const family = page.locale === "en" ? route : route.slice(page.locale.length + 1);
    if (!/^\/(compare(?:\/|$)|alternatives\/)/.test(family)) continue;
    if (!comparisons.has(family)) comparisons.set(family, []);
    comparisons.get(family).push(page);
  }
  const comparisonLinks = [...comparisons].sort(([a],[b]) => a.localeCompare(b)).map(([family, variants]) => {
    const links = variants.filter(page => page.locale !== "en").map(page => `[${page.locale}](${page.canonical}.md)`);
    const english = pages.get(family);
    return `- [${english.heading}](${english.canonical}.md) · ${links.join(" · ")}`;
  });
  const index = ["# Bloom Engine", "", ...links, "- [llms-full.txt](" + home.canonical + "llms-full.txt)", "", "## " + pages.get("/compare").heading, "", ...comparisonLinks, "", "## " + docs.heading, "", ...docs.sections.map((s) => `- [${s.title}](${s.url})`), ""];
  await writeFile(path.join(dist, "llms.txt"), index.join("\n"));
  await writeFile(path.join(dist, "llms-full.txt"), docs.body);
}
