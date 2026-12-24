import DesktopHeroDownload from "./DesktopHeroDownload";
import DesktopHeroSeeHow from "./DesktopHeroSeeHow";
import DesktopHeroImage from "./DesktopHeroImage";
import DictationBubble from "./DictationBubble";
import DesktopPersonColor from "./DesktopPersonColor";
import styles from "../DesktopHero.module.css";

const assets = "/landing-assets/desktop-hero";

export default function DesktopHero() {
  return (
    <div className={styles.desktop}>
      <DesktopPersonColor />
      <div className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <div className={styles.badge}>
            <div className={styles.badgePaint} aria-hidden="true">
              <div><DesktopHeroImage src={`${assets}/badge-stroke.svg`} motionSrc={`${assets}/badge-stroke-motion.svg`} alt="" width={380.8} height={49.2755} /></div>
            </div>
            <p>Voice dictation for <span>AI</span> prompting</p>
          </div>
          <h1 id="hero-title" className={styles.title}>
            <span>Just</span> <span>say</span> <span>it.</span>
          </h1>
          <DesktopHeroDownload buttonClass={styles.startButton} noteClass={styles.noAccount} />
          <DesktopHeroSeeHow className={styles.seeHow} />
        </div>

        <DictationBubble assets={assets} />
        <div className={styles.caption}>
          <div className={styles.captionPaint} aria-hidden="true">
            <div><DesktopHeroImage src={`${assets}/caption-stroke.svg`} width={208.699} height={45.3807} alt="" /></div>
          </div>
          <p><strong>Hold fn. Speak.</strong> Text appears wherever your cursor is — Claude, Slack, ChatGPT, email.</p>
        </div>

        <div className={styles.sectionLine}>
          <DesktopHeroImage
            src={`${assets}/section-line.svg`}
            motionSrc={`${assets}/section-line-motion-compact.svg`}
            wideMotionSrc={`${assets}/section-line-motion-wide.svg`}
            width={727.404} height={2085} alt="" aria-hidden="true"
          />
          {/* Trace back from the first half-dash in section-line.svg to the laptop.
              Each path spans a half-dash plus whole 24px periods. */}
          <svg className={styles.laptopReturn} width="100%" height="240" aria-hidden="true"
            fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" strokeDasharray="12 12" strokeDashoffset="6">
            <path className={styles.compactArc} pathLength={942}
              d="M570.779 3 C463 -.83 382 90 293 138 C134 224 -12 246 -98 215 C-180 186 -202 95 -148.6 52" />
            <path className={styles.wideArc} pathLength={1038}
              d="M570.779 3 C439 -1.7 311 72 210 125 C16 226 -120 247 -208 215 C-290 186 -312 95 -258.6 52" />
          </svg>
          <p className={styles.loopCaption}>
            <span>No account. No email.</span><br />You already know how to use it.
          </p>
        </div>
      </div>
      <DesktopHeroImage className={styles.divider} src={`${assets}/divider.svg`} width={1526} height={1} alt="" aria-hidden="true" />
    </div>
  );
}
