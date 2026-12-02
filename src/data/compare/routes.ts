import { products, type Field, type Product, type Fact } from "./facts";

export interface ComparisonRoute { path: string; product?: Product; alternative?: boolean }
export const comparisonRoutes: ComparisonRoute[] = [
  { path: "/compare" },
  ...products.flatMap(product => {
    const routes: ComparisonRoute[] = [{ path: "/compare/" + product.id, product }];
    if (product.alternative) routes.push({path: "/alternatives/" + product.alternative, product, alternative: true});
    return routes;
  }),
];
type Translate = (key: string) => string;
export const fieldLabels: Record<Field, string> = {
  language:"guides.language", licence:"start.licence", version:"compare.version", editor:"compare.editor",
  platform:"compare.platform", render:"compare.render", physics:"compare.physics", flow:"guides.workflow",
  price:"compare.priceLabel", mobile:"compare.mobile",
};
// Keep measured values, vendor prices and toolchain identifiers identical across locales.
const values: Record<string, string> = {
  speed: "120", width: "640", model: "Claude Opus 5.5", tool: "Claude Code", mac: "Apple M1 Max", phone: "iPhone 16 Pro",
  pc: "Windows 11 · Ryzen 5 7640HS · Radeon 760M · 26 GB RAM",
  issue: "294338", rebuild: "5.4 s", fps: "60 fps", entries: "29", clean: "11 min 27 s",
  portRebuild: "≈16 s", portSize: "103 MB", gameLines: "2", totalLines: "428",
  timeBevy: "145 min", sizeBevy: "131 MB", editorPrice: "US$12", share: "30%",
  summerPlans: "Pro US$20 · Pro+ US$60 · Ultra US$200",
  personal: "US$200,000", annual: "US$2,310", monthly: "US$210", royalty: "5%", threshold: "US$1,000,000",
  playPersonal: "US$15", playOrg: "US$50", rosePlans: "Indie Dev US$15 · 10x Dev US$30 · Pro US$50 · Scale US$100",
  desktop: "0.8.8", cli: "4.9.2",
};
export function comparisonText(t: Translate, key: string) {
  return t("compare." + key).replace(/\{(\w+)\}/g, (original, name) => values[name] ?? original);
}
export function factText(t: Translate, fact?: Fact) {
  if (!fact) return "—";
  if (!fact.localized) return fact.value;
  return comparisonText(t, fact.value);
}
export function comparisonTitle(t: Translate, page: ComparisonRoute) {
  if (!page.product) return t("compare.hub");
  return page.alternative ? t("compare." + page.product.id + ".alt.title")
    : t("compare.comparison").replace("{name}", page.product.name);
}
