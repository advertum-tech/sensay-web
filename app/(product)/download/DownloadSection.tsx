"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { DownloadPanel } from "@/app/components/DownloadPicker";
import { usePlatform } from "@/app/hooks/usePlatform";
import PrimaryDownload from "@/app/landing/components/PrimaryDownload";

export default function DownloadSection({ children }: { children: ReactNode }) {
  const { platform } = usePlatform();

  return (
    <div className="grid grid-cols-1 items-start justify-items-center gap-6 lg:grid-cols-[minmax(0,1fr)_520px] lg:gap-10 xl:gap-20">
      <div className="w-full max-w-[520px] px-2.5 md:px-0 md:max-lg:grid md:max-lg:max-w-[740px] md:max-lg:grid-cols-2 md:max-lg:items-center md:max-lg:gap-x-5 lg:sticky lg:top-28 lg:mt-16 lg:max-w-none [container-type:inline-size]">
        <h1 className="text-[min(15cqw,90px)] leading-[.9] uppercase md:max-lg:text-[50px] md:max-lg:leading-[50px]">
          <strong className="block font-bold">Download</strong>{" "}
          <span className="font-normal">Sensay<span className="text-[#ff4122]" aria-hidden="true">.</span></span>
        </h1>
        <div className="relative my-5 md:mt-0 md:mb-8 md:flex md:h-[175px] md:items-center md:justify-center lg:mt-8">
          <Image unoptimized src="/landing-assets/pricing-swirl.svg" width={354} height={177} alt=""
            className="pointer-events-none absolute hidden rotate-2 md:block" />
          <p className="max-w-[275px] text-balance text-[16px] font-medium uppercase leading-7 md:w-[212px] md:-rotate-[5deg]">
            <strong className="font-bold">Voice dictation</strong> for macOS, Windows and Linux.
          </p>
        </div>
        <div className="md:max-lg:col-span-2">
          <PrimaryDownload platform={platform} location="download_page_button" />
          {children}
        </div>
      </div>
      <DownloadPanel platform={platform} location="download_page_list" />
    </div>
  );
}
