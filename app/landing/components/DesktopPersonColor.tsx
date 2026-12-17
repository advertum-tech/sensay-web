// Match the existing mobile portrait while preserving neutral tones and the alpha mask.
export default function DesktopPersonColor() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute", pointerEvents: "none" }}>
      <defs>
        <filter id="sensay-desktop-person-color" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          {/* Soft chroma selections leave the neutral table and contact shadows untouched. */}
          <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  8 0 -8 0 -0.96" result="warmMask" />
          <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -8 0 8 0 -0.96" result="blueMask" />
          <feComposite in="warmMask" in2="blueMask" operator="arithmetic" k2="1" k3="1" result="colorMask" />

          <feColorMatrix in="SourceGraphic" type="saturate" values="0.65" result="skinTone" />
          <feComponentTransfer in="skinTone" result="skinGrade">
            <feFuncR type="linear" slope="1.12" />
            <feFuncG type="linear" slope="1.12" />
            <feFuncB type="linear" slope="1.12" />
          </feComponentTransfer>
          <feComposite in="skinGrade" in2="warmMask" operator="in" result="skin" />

          <feColorMatrix in="SourceGraphic" type="hueRotate" values="-3" result="shirtHue" />
          <feColorMatrix in="shirtHue" type="saturate" values="0.85" result="shirtTone" />
          <feComponentTransfer in="shirtTone" result="shirtGrade">
            <feFuncR type="linear" slope="0.95" />
            <feFuncG type="linear" slope="0.95" />
            <feFuncB type="linear" slope="0.95" />
          </feComponentTransfer>
          <feComposite in="shirtGrade" in2="blueMask" operator="in" result="shirt" />

          {/* Add complementary masks so translucent hair keeps its original alpha. */}
          <feComposite in="SourceGraphic" in2="colorMask" operator="out" result="neutral" />
          <feComposite in="neutral" in2="skin" operator="arithmetic" k2="1" k3="1" result="neutralAndSkin" />
          <feComposite in="neutralAndSkin" in2="shirt" operator="arithmetic" k2="1" k3="1" />
        </filter>
      </defs>
    </svg>
  );
}
