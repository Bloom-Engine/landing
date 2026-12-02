import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { load } from "cheerio";

const site = "https://bloomengine.dev";
const read = (file) => readFile(file, "utf8");
const catalogs = (await readdir("src/messages")).filter((f) => f.endsWith(".json"));
const locales = catalogs.map((file) => path.basename(file, ".json"));
const english = JSON.parse(await read("src/messages/en.json"));
const sections = ["start", "templates", "facts", "guides", "threeNative", "tsGame", "watchGame", "rayGame", "godotGuide", "summerGuide", "webviewGuide", "community", "gamePrompts", "compare"];
const comparisonPages = ["threejs", "phaser", "godot", "raylib", "summer-engine", "bevy", "unity", "unreal", "cpp-sdl3", "babylonjs", "playcanvas", "defold", "rosebud"];
const alternativePages = ["threejs-native-app", "phaser-native-mobile", "godot-typescript", "raylib-typescript", "summer-engine-open-source"];
const comparisonRoutes = new Set(["/compare", ...comparisonPages.map(p => "/compare/" + p), ...alternativePages.map(p => "/alternatives/" + p)]);
const compact = new Set(["babylonjs", "playcanvas", "defold", "rosebud"].map(p => "/compare/" + p));
const routes = ["/templates", "/for-agents", "/threejs-native", "/typescript-game-engine", "/apple-watch-game-engine", "/raylib-typescript", "/compare/threejs-webview", ...comparisonRoutes];
const llms = await read("dist/llms.txt");
const sitemap = load(await read("dist/sitemap.xml"), { xml: true });
const entries = new Map(sitemap("url").map((_, el) => [[sitemap(el).find("loc").text(), el]]).get());

for (const locale of locales) {
  const messages = JSON.parse(await read("src/messages/" + locale + ".json"));
  for (const section of sections) {
    for (const [key, value] of Object.entries(english[section])) {
      const actual = messages[section]?.[key];
      const label = locale + " " + section + "." + key;
      assert.ok(typeof actual === "string" && actual.trim(), label);
      assert.deepEqual(actual.match(/\{\w+\}/g)?.sort() ?? [], value.match(/\{\w+\}/g)?.sort() ?? [], label);
    }
  }
  const prefix = locale === "en" ? "" : "/" + locale;
  const home = load(await read("dist" + prefix + "/index.html"));
  const footerLinks = new Set(home("footer a[href]").map((_, a) => home(a).attr("href")).get());
  for (const route of routes) {
    const local = (locale === "en" ? "" : "/" + locale) + route;
    const url = site + local;
    const $ = load(await read("dist" + local + "/index.html"));
    assert.equal($("html").attr("lang"), locale, url);
    assert.equal($('link[rel="canonical"]').attr("href"), url, url);
    const entry = entries.get(url);
    assert.ok(entry, url);
    const variants = new Map(sitemap(entry).children("[hreflang]").map((_, el) =>
      [[sitemap(el).attr("hreflang"), sitemap(el).attr("href")]]
    ).get());
    for (const other of locales) {
      assert.equal(variants.get(other), site + (other === "en" ? "" : "/" + other) + route, url);
    }
    const md = await read("dist" + local + ".md");
    assert.ok(md.includes($("h1").text()), url + ".md");
    const image = new URL($('meta[property="og:image"]').attr("content"));
    assert.equal(image.pathname, "/share" + local + ".png");
    const png = await readFile("dist" + image.pathname);
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
    const schemas = $('script[type="application/ld+json"]').map((_, el) => JSON.parse($(el).text())).get();
    if (route === "/for-agents") assert.ok(schemas.some((s) => s["@type"] === "SoftwareApplication"), url);
    if (comparisonRoutes.has(route)) {
      assert.ok(footerLinks.has(local), "Missing footer link: " + url);
      assert.ok(llms.includes("(" + url + ".md)"), "Missing LLM entry: " + url);
      assert.ok($('main time[datetime="2026-12-02"]').length, "Missing verification date: " + url);
      assert.ok(!$("main").text().match(/\{(?:name|other|model|version|minutes|size|[a-z]+Price)\}|\bcompare\.[a-z]/), "Unresolved copy: " + url);
      for (const link of $("main sup a")) {
        assert.match($(link).attr("href"), /^(https:\/\/|\/)/, url);
        assert.ok($(link).attr("title").includes("2026-12-02"), url);
        assert.doesNotMatch($(link).text(), /\[0\]/, url);
      }
      if (route === "/compare") {
        assert.equal($(".compare-hub-table tbody tr").length, comparisonPages.length + 1, url);
        for (const family of comparisonRoutes) if (family !== route) {
          assert.ok($('main a[href="' + prefix + family + '"]').length, "Hub missing " + family + " in " + url);
        }
      } else if (!compact.has(route)) {
        const blocks = $("main pre code").map((_, el) => $(el).text()).get();
        assert.equal(blocks.length, 2, url);
        for (const block of blocks) assert.ok(md.includes(block.trim()), "Missing code in " + url + ".md");
      }
    }
    if (!["/templates", "/for-agents", "/compare"].includes(route) && !compact.has(route)) {
      const faq = schemas.find((s) => s["@type"] === "FAQPage");
      assert.ok(faq?.mainEntity.length, url);
      if (comparisonRoutes.has(route)) assert.ok(faq.mainEntity.length >= 4 && faq.mainEntity.length <= 6, url);
      for (const question of faq.mainEntity) {
        assert.ok($("main h3").text().includes(question.name), url);
        assert.ok($("main p").text().includes(question.acceptedAnswer.text), url);
      }
    } else if (comparisonRoutes.has(route)) {
      assert.ok(!schemas.some(s => s["@type"] === "FAQPage"), "FAQ schema without visible FAQ: " + url);
    }
  }
}
assert.equal(await read("dist/docs.md"), await read("dist/llms-full.txt"));
assert.ok((await read("dist/llms.txt")).includes(site + "/docs#quick-start"));
assert.ok((await read("dist/robots.txt")).includes(site + "/sitemap.xml"));
console.log(`Checked ${routes.length} new routes in ${locales.length} locales, Markdown, discovery files, translations, share cards and structured data.`);
