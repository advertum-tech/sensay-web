import { notFound } from "next/navigation";
import { showBlogLink } from "@/app/blog/stories";
import { JournalShell } from "@/app/blog/JournalShell";

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  if (!showBlogLink) notFound();
  return <JournalShell>{children}</JournalShell>;
}
