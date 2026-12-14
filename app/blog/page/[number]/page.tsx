import { CatalogView } from "../../CatalogView";
import { getCatalog } from "../../catalog";
import { catalogMetadata } from "../../seo";

type Props = { params: Promise<{ number: string }> };

export const dynamic = "error";
export const dynamicParams = false;

export function generateStaticParams() {
  // The first page always lives at /blog.
  return Array.from({ length: getCatalog().pages - 1 }, (_, i) => ({ number: String(i + 2) }));
}

export async function generateMetadata({ params }: Props) {
  return catalogMetadata(getCatalog((await params).number));
}

export default async function CatalogPage({ params }: Props) {
  return <CatalogView catalog={getCatalog((await params).number)} />;
}
