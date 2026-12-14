import { CatalogView } from "./CatalogView";
import { getCatalog } from "./catalog";
import { catalogMetadata } from "./seo";

export const dynamic = "error";

export function generateMetadata() {
  return catalogMetadata(getCatalog());
}

export default function BlogPage() {
  return <CatalogView catalog={getCatalog()} />;
}
