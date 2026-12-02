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
export function factText(t: Translate, fact?: Fact) {
  if (!fact) return "—";
  if (!fact.localized) return fact.value;
  return t("compare." + fact.value).replace("{desktop}", "0.8.8").replace("{cli}", "4.9.2");
}
export function comparisonTitle(t: Translate, page: ComparisonRoute) {
  if (!page.product) return t("compare.hub");
  return page.alternative ? t("compare." + page.product.id + ".alt.title")
    : t("compare.comparison").replace("{name}", page.product.name);
}
