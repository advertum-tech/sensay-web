import Image from "next/image";
import Link from "next/link";
import DownloadButton from "@/app/blog/DownloadButton";
import { showBlogLink } from "@/app/blog/stories";
import BetaStamp from "./BetaStamp";

const actionStyle = "shrink-0 whitespace-nowrap rounded-[5px] border border-black/60 bg-white px-3 py-[5px] text-[13px] font-bold uppercase text-[#FF4122] transition-colors duration-200 hover:border-[#FF4122] hover:bg-[#FF4122] hover:text-white md:px-5 md:text-[14px]";

export default function LandingHeader({ page = "home" }: { page?: "home" | "downloads" | "journal" }) {
  return (
    <header className="sticky top-0 z-50 mt-[5px] font-['Inter',sans-serif] text-black md:mt-[13px]">
      <div className="relative ml-[11px] mr-[5px] flex h-[60px] items-center justify-between gap-3 rounded-2xl bg-white px-3 min-[440px]:px-5 md:mx-[15px] md:h-[70px] md:gap-8 md:px-8">
        <Link href="/" aria-label="Sensay home" className="flex shrink-0 items-center gap-2">
          <Image unoptimized src="/icon.svg" alt="" width={40} height={40} />
          <span className="hidden text-[18px] text-black/80 min-[380px]:inline"><span className="font-light">Sen</span>say</span>
          <span className="hidden min-[540px]:inline">
            <BetaStamp size="header" delayMs={400} className="ml-1 -rotate-[6deg]">Private beta</BetaStamp>
          </span>
        </Link>
        {showBlogLink && (
          <nav aria-label="Main" className="ml-auto flex items-center gap-3 text-[13px] font-medium md:gap-8 md:text-[14px]">
            <Link href="/blog" className="py-3 transition-colors hover:text-[#FF4122]">Blog</Link>
            <Link href="/download" className="py-3 transition-colors hover:text-[#FF4122]">Downloads</Link>
          </nav>
        )}
        {page === "journal" ? (
          <DownloadButton withDownloadPage={showBlogLink} className={actionStyle}>Try free</DownloadButton>
        ) : (
          <a href={page === "home" ? "#start-for-free" : "#platforms"} className={actionStyle}>Try free</a>
        )}
        <svg
          className="absolute bottom-0 -left-[10px] pointer-events-none"
          viewBox="0 0 25 16"
          width="25"
          height="16"
          overflow="visible"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M9.69629 0 C9.69631 0.739 9.75028 1.465 9.85352 2.176 C9.37967 5.45 8.02879 8.021 6.52148 9.938 C4.56442 12.429 2.35535 13.807 1.49609 14.182 L0 14.834 L1.60547 15.132 C7.703 16.26 12.8784 14.623 16.4893 12.557 C18.8475 14.101 21.6668 15 24.6963 15 H25 V0 Z" />
        </svg>
      </div>
    </header>
  );
}
