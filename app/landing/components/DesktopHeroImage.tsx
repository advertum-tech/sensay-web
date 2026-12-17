import type { ComponentProps } from "react";

export const desktopQuery = "(min-width: 1280px)";

// A hidden <img> would still download on phones. Let the browser select the
// desktop asset before fetching it, even when JavaScript is disabled.
export default function DesktopHeroImage({ src, alt, ...props }: ComponentProps<"img"> & { src: string }) {
  return (
    <picture>
      <source media={desktopQuery} srcSet={src} />
      <img {...props} alt={alt} src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" />
    </picture>
  );
}
