"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const guides = { href: "/blog", label: "Guides & Stories" };
const downloads = { href: "/download", label: "Downloads" };
const facts = { href: "/facts", label: "Product facts" };

export default function SiteNavigation({ footer = false }: { footer?: boolean }) {
  const pathname = usePathname();
  const items = footer ? [downloads, guides, facts] : [guides, downloads];

  return (
    <nav aria-label={footer ? "Explore Sensay" : "Main"} className={footer
      ? "mb-4 flex flex-wrap items-center justify-center gap-x-5 font-['Inter',sans-serif] text-[16px] font-medium text-[#e3dad0] md:gap-x-8"
      : "ml-auto flex items-center gap-3 text-[13px] font-medium max-[380px]:gap-2 max-[380px]:text-[12px] md:gap-8 md:text-[14px]"}>
      {items.map(({ href, label }) => {
        const current = pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined;
        const color = footer
          ? (current ? "text-white" : "underline hover:text-white")
          : (current ? "text-[#FF4122]" : "hover:text-[#FF4122]");
        return (
          <Link key={href} href={href} aria-current={current}
            className={`whitespace-nowrap py-3 underline-offset-4 transition-colors ${color} ${current ? "underline decoration-[#FF4122] decoration-2" : ""}`}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
