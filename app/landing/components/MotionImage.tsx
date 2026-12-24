import type { ComponentProps } from "react";

type MotionImageProps = ComponentProps<"img"> & { src: string; motionSrc?: string };

// Moving artwork for phones and tablets. "x.svg" has a moving twin "x-motion.svg"
// of the same size, unless motionSrc names another one; visitors who prefer reduced motion keep the still original.
export default function MotionImage({ src, motionSrc = src.replace(/\.svg$/, "-motion.svg"), alt = "", ...props }: MotionImageProps) {
  return (
    <picture className="contents">
      <source media="(prefers-reduced-motion: no-preference)" srcSet={motionSrc} />
      <img {...props} alt={alt} src={src} />
    </picture>
  );
}
