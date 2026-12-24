import type { ComponentProps } from "react";

export const desktopQuery = "(min-width: 1280px)";

type DesktopHeroImageProps = ComponentProps<"img"> & {
  src: string;
  motionSrc?: string;
  wideMotionSrc?: string;
};

// A hidden <img> would still download on phones. Let the browser select the
// desktop asset before fetching it, even when JavaScript is disabled.
export default function DesktopHeroImage({ src, alt, motionSrc, wideMotionSrc, ...props }: DesktopHeroImageProps) {
  return (
    <picture>
      {wideMotionSrc && <source media="(min-width: 1500px) and (prefers-reduced-motion: no-preference)" srcSet={wideMotionSrc} />}
      {motionSrc && <source media={`${desktopQuery} and (prefers-reduced-motion: no-preference)`} srcSet={motionSrc} />}
      <source media={desktopQuery} srcSet={src} />
      <img {...props} alt={alt} src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" />
    </picture>
  );
}
