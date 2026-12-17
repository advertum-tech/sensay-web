import { notFound } from "next/navigation";
import { showBlogLink } from "@/app/blog/stories";

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  if (!showBlogLink) notFound();
  return children;
}
