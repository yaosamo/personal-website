import Head from "next/head";
import Link from "next/link";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Distance Your Throw",
      operatingSystem: "iOS",
      applicationCategory: "SportsApplication",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      downloadUrl:
        "https://apps.apple.com/app/apple-store/id6845785434?pt=yaosamo&ct=seo-landing&mt=8",
      description:
        "Measure every disc golf throw with your iPhone camera — no GPS guesswork. Walk to your disc, tap Landing, and share the bomb.",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Why is camera tracking more accurate than GPS for disc golf throws?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Consumer phone GPS often drifts by 15–30 feet in parks or near trees. ARKit visual-inertial odometry tracks physical motion across the ground, typically within ~1% accuracy.",
          },
        },
        {
          "@type": "Question",
          name: "Does Distance Your Throw support both feet and meters?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, you can switch between feet and meters anytime, and it displays both after you land.",
          },
        },
      ],
    },
  ],
};

export default function DistanceYourThrow() {
  return (
    <>
      <Head>
        <title>Distance Your Throw — Measure Disc Golf Throws with Your iPhone Camera</title>
        <meta
          name="description"
          content="Measure disc golf throws accurately with your iPhone camera (ARKit) — no GPS guesswork. Track field work, auto-read disc stamps, and share 9:16 throw cards."
        />
        <meta
          name="apple-itunes-app"
          content="app-id=6845785434, app-argument=https://apps.apple.com/app/apple-store/id6845785434?pt=yaosamo&ct=smart-banner&mt=8"
        />
        <link rel="canonical" href="https://yaosamo.com/distance-your-throw" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      <main
        style={{
          maxWidth: 720,
          margin: "0 auto",
          padding: "56px 24px 80px",
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
          lineHeight: 1.65,
          color: "#0a0a0c",
        }}
      >
        <Link href="/" style={{ fontSize: 14, color: "rgba(10,10,12,0.58)", textDecoration: "none" }}>
          ← Yaosamo
        </Link>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", letterSpacing: "-0.025em", lineHeight: 1.15, margin: "18px 0 14px" }}>
          Measure disc golf throws with your iPhone camera — no GPS guesswork
        </h1>
        <p style={{ color: "rgba(10,10,12,0.62)", fontSize: 16 }}>
          Standard GPS throw trackers can drift by 15–30 feet in parks or near trees.{" "}
          <strong>Distance Your Throw</strong> uses your iPhone&apos;s camera and motion sensors
          (ARKit) to track every step from the tee to your disc—typically within ~1% accuracy—with
          automatic GPS fallback if you put your phone in your pocket.
        </p>
        <a
          href="https://apps.apple.com/app/apple-store/id6845785434?pt=yaosamo&ct=seo-landing&mt=8"
          style={{
            display: "inline-block",
            marginTop: 14,
            padding: "12px 22px",
            background: "#0a0a0c",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: 999,
            fontWeight: 500,
            fontSize: 15,
          }}
        >
          Download Free on the App Store
        </a>

        <h2 style={{ fontSize: 20, margin: "36px 0 10px" }}>How it works in field work</h2>
        <ol style={{ color: "rgba(10,10,12,0.62)", fontSize: 16, paddingLeft: 20 }}>
          <li>Tap <strong>Start</strong> at the tee.</li>
          <li>Walk to your disc and watch the live distance climb in feet or meters.</li>
          <li>
            Tap <strong>Landing</strong> to mark the disc, auto-read its stamp (brand, plastic,
            mold), and save a 9:16 story-ready share card.
          </li>
        </ol>

        <h2 style={{ fontSize: 20, margin: "36px 0 10px" }}>Frequently Asked Questions</h2>
        <p style={{ color: "rgba(10,10,12,0.62)", fontSize: 16 }}>
          <strong style={{ color: "#0a0a0c" }}>
            Why is camera tracking more accurate than GPS for disc golf?
          </strong>
          <br />
          Consumer phone GPS drifts by several meters, especially on 150–400 ft throws.
          Visual-inertial odometry (ARKit) measures physical motion across the ground, giving
          consistent, repeatable field-work numbers.
        </p>
        <p style={{ color: "rgba(10,10,12,0.62)", fontSize: 16 }}>
          <strong style={{ color: "#0a0a0c" }}>Does it work in both feet and meters?</strong>
          <br />
          Yes—switch between feet and meters anytime, and see both after you land.
        </p>
        <p style={{ color: "rgba(10,10,12,0.62)", fontSize: 16 }}>
          <strong style={{ color: "#0a0a0c" }}>Is it free and private?</strong>
          <br />
          Yes. Free on the App Store, no account, no ads, no tracking—your throws and photos stay on
          your iPhone.
        </p>

        <footer
          style={{
            marginTop: 64,
            paddingTop: 24,
            borderTop: "1px solid rgba(0,0,0,0.08)",
            fontSize: 13,
            color: "rgba(10,10,12,0.58)",
            display: "flex",
            flexWrap: "wrap",
            gap: 14,
          }}
        >
          <span>More free apps by Yaosamo:</span>
          <a href="https://nothing.yaosamo.com/?utm_source=distance&utm_medium=seo" style={{ color: "#0a0a0c" }}>
            Nothing (Mac/iOS Writer)
          </a>
          <a href="https://bubbleg.yaosamo.com/?utm_source=distance&utm_medium=seo" style={{ color: "#0a0a0c" }}>
            Bubbleg (Mac Window Switcher)
          </a>
          <a href="https://apps.apple.com/us/app/yaosamo-time-timezone-clock/id6759643546" style={{ color: "#0a0a0c" }}>
            Time (Mac)
          </a>
        </footer>
      </main>
    </>
  );
}
