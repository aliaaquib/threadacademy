import type { Metadata } from "next";

// This lesson moved into the 1.1 Number systems notes; old links land there.
const TO = "/learn/cambridge-igcse/computer-science/number-systems";

export const metadata: Metadata = { title: "Moved · Thread Academy", robots: { index: false }, alternates: { canonical: TO } };

export default function Moved() {
  return (
    <main id="main" className="lesson">
      <meta httpEquiv="refresh" content={`0; url=${TO}`} />
      <p>
        This lesson has moved to <a href={TO}>1.1 Number systems</a>.
      </p>
    </main>
  );
}
