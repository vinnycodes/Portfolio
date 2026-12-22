// Illustrations for the Monday brief's sample pages, from the design's
// inline SVGs. Decorative.

/** A stage under spotlights, the crowd in silhouette. */
export function LiveShowArt() {
  return (
    <svg
      aria-hidden="true"
      className="block size-full"
      viewBox="0 0 200 220"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="200" height="220" fill="#491a63" />
      <path d="M40 0L-20 220H90z" fill="#ff5fa2" opacity=".45" />
      <path d="M160 0L110 220H220z" fill="#ffb347" opacity=".45" />
      <path d="M100 0L55 220H145z" fill="#fdeaf4" opacity=".22" />
      <rect y="178" width="200" height="42" fill="#1b0828" />
      <ellipse cx="100" cy="180" rx="62" ry="9" fill="#ffb347" />
      <path d="M84 178l4-44h24l4 44z" fill="#1b0828" />
      <circle cx="100" cy="118" r="15" fill="#1b0828" />
      <g fill="#0f0417">
        <circle cx="18" cy="212" r="16" />
        <circle cx="52" cy="217" r="15" />
        <circle cx="88" cy="212" r="16" />
        <circle cx="124" cy="218" r="15" />
        <circle cx="158" cy="211" r="17" />
        <circle cx="192" cy="217" r="15" />
      </g>
    </svg>
  );
}

/** A video player over its chapter list. */
export function WaitlistArt() {
  return (
    <svg
      aria-hidden="true"
      className="block size-full"
      viewBox="0 0 200 220"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="200" height="220" fill="#5a37ff" />
      <rect x="22" y="34" width="156" height="92" rx="8" fill="#1c1440" />
      <circle cx="100" cy="80" r="20" fill="#fff" />
      <path d="M94 70l17 10-17 10z" fill="#5a37ff" />
      <g fill="#ffb347">
        <rect x="22" y="138" width="40" height="8" rx="2" />
        <rect x="66" y="138" width="62" height="8" rx="2" fill="#ff5fa2" />
        <rect x="132" y="138" width="46" height="8" rx="2" fill="#3de0ff" />
      </g>
      <g fill="#fff">
        <rect x="38" y="160" width="86" height="7" rx="3" />
        <rect x="38" y="176" width="112" height="7" rx="3" />
        <rect x="38" y="192" width="70" height="7" rx="3" />
      </g>
      <rect x="22" y="160" width="8" height="7" fill="#ffb347" />
      <rect x="22" y="176" width="8" height="7" fill="#ff5fa2" />
      <rect x="22" y="192" width="8" height="7" fill="#3de0ff" />
    </svg>
  );
}

/** A question mark on a stack of cards. */
export function QuestionArt() {
  return (
    <svg
      aria-hidden="true"
      className="block size-full"
      viewBox="0 0 200 220"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="200" height="220" fill="#ffb59f" />
      <rect
        x="42"
        y="50"
        width="120"
        height="146"
        rx="14"
        fill="#c94a2c"
        transform="rotate(8 102 123)"
      />
      <rect
        x="38"
        y="44"
        width="120"
        height="146"
        rx="14"
        fill="#fff1ea"
        transform="rotate(-4 98 117)"
      />
      <path
        d="M76 92c0-32 48-32 48-2 0 22-24 20-24 42"
        fill="none"
        stroke="#2b0d08"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <circle cx="100" cy="158" r="8" fill="#2b0d08" />
    </svg>
  );
}
