// Pixel-art scenes from the design (.viz.px), converted from its inline
// SVGs. Decorative: each renders aria-hidden. Animation lives in
// PixelArt.module.scss and stops under reduced motion. Each scene also
// holds hover extras (design: .eg) that play while its card is hovered
// or has focus inside it.

import type { CSSProperties, ReactNode } from 'react';

import type { PixelScene } from '@/types/content';

import styles from './PixelArt.module.scss';

/** Shared <svg> frame: 160×80 grid, crisp pixels. */
export function Frame({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 160 80"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={styles.scene}
    >
      {children}
    </svg>
  );
}

/** Two browsers passing packets (design: Play, p2p). */
export function PeerToPeerScene() {
  return (
    <Frame>
      <rect width="160" height="80" fill="#1a1c2c" />
      <rect x="138" y="6" width="6" height="2" fill="#f4f4f4" />
      <rect x="136" y="8" width="10" height="6" fill="#f4f4f4" />
      <rect x="138" y="14" width="6" height="2" fill="#f4f4f4" />
      <rect x="141" y="8" width="5" height="4" fill="#94b0c2" />
      <rect
        className={styles.blk2}
        x="12"
        y="8"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="50"
        y="5"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="96"
        y="9"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="140"
        y="6"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="30"
        y="14"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="120"
        y="14"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect x="0" y="66" width="160" height="2" fill="#a7f070" />
      <rect x="0" y="68" width="160" height="12" fill="#38b764" />
      <rect x="0" y="70" width="8" height="1" fill="#257179" />
      <rect x="4" y="74" width="8" height="1" fill="#257179" />
      <rect x="16" y="70" width="8" height="1" fill="#257179" />
      <rect x="20" y="74" width="8" height="1" fill="#257179" />
      <rect x="32" y="70" width="8" height="1" fill="#257179" />
      <rect x="36" y="74" width="8" height="1" fill="#257179" />
      <rect x="48" y="70" width="8" height="1" fill="#257179" />
      <rect x="52" y="74" width="8" height="1" fill="#257179" />
      <rect x="64" y="70" width="8" height="1" fill="#257179" />
      <rect x="68" y="74" width="8" height="1" fill="#257179" />
      <rect x="80" y="70" width="8" height="1" fill="#257179" />
      <rect x="84" y="74" width="8" height="1" fill="#257179" />
      <rect x="96" y="70" width="8" height="1" fill="#257179" />
      <rect x="100" y="74" width="8" height="1" fill="#257179" />
      <rect x="112" y="70" width="8" height="1" fill="#257179" />
      <rect x="116" y="74" width="8" height="1" fill="#257179" />
      <rect x="128" y="70" width="8" height="1" fill="#257179" />
      <rect x="132" y="74" width="8" height="1" fill="#257179" />
      <rect x="144" y="70" width="8" height="1" fill="#257179" />
      <rect x="148" y="74" width="8" height="1" fill="#257179" />
      <rect x="0" y="66" width="160" height="1" fill="#f4f4f4" />
      <rect x="8" y="28" width="26" height="22" fill="#333c57" />
      <rect x="9" y="29" width="24" height="1" fill="#566c86" />
      <rect x="11" y="31" width="20" height="16" fill="#29366f" />
      <rect x="11" y="31" width="20" height="2" fill="#3b5dc9" />
      <rect x="11" y="31" width="2" height="16" fill="#3b5dc9" />
      <rect
        className={styles.blk}
        x="14"
        y="40"
        width="4"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="18" y="52" width="6" height="3" fill="#566c86" />
      <rect x="14" y="55" width="14" height="2" fill="#333c57" />
      <rect x="67" y="28" width="26" height="22" fill="#333c57" />
      <rect x="68" y="29" width="24" height="1" fill="#566c86" />
      <rect x="70" y="31" width="20" height="16" fill="#b13e53" />
      <rect x="70" y="31" width="20" height="2" fill="#ef7d57" />
      <rect x="70" y="31" width="2" height="16" fill="#ef7d57" />
      <rect
        className={styles.blk}
        x="73"
        y="40"
        width="4"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="77" y="52" width="6" height="3" fill="#566c86" />
      <rect x="73" y="55" width="14" height="2" fill="#333c57" />
      <rect x="126" y="28" width="26" height="22" fill="#333c57" />
      <rect x="127" y="29" width="24" height="1" fill="#566c86" />
      <rect x="129" y="31" width="20" height="16" fill="#257179" />
      <rect x="129" y="31" width="20" height="2" fill="#38b764" />
      <rect x="129" y="31" width="2" height="16" fill="#38b764" />
      <rect
        className={styles.blk}
        x="132"
        y="40"
        width="4"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="136" y="52" width="6" height="3" fill="#566c86" />
      <rect x="132" y="55" width="14" height="2" fill="#333c57" />
      <rect x="36" y="38" width="2" height="2" fill="#566c86" />
      <rect x="41" y="38" width="2" height="2" fill="#566c86" />
      <rect x="46" y="38" width="2" height="2" fill="#566c86" />
      <rect x="51" y="38" width="2" height="2" fill="#566c86" />
      <rect x="56" y="38" width="2" height="2" fill="#566c86" />
      <rect x="61" y="38" width="2" height="2" fill="#566c86" />
      <rect x="95" y="38" width="2" height="2" fill="#566c86" />
      <rect x="100" y="38" width="2" height="2" fill="#566c86" />
      <rect x="105" y="38" width="2" height="2" fill="#566c86" />
      <rect x="110" y="38" width="2" height="2" fill="#566c86" />
      <rect x="115" y="38" width="2" height="2" fill="#566c86" />
      <rect x="120" y="38" width="2" height="2" fill="#566c86" />
      <rect
        className={styles.pk1}
        x="36"
        y="36"
        width="5"
        height="5"
        fill="#ffcd75"
      />
      <rect
        className={styles.pk2}
        x="95"
        y="36"
        width="5"
        height="5"
        fill="#73eff7"
      />
      <rect
        className={styles.pk1}
        x="37"
        y="37"
        width="2"
        height="2"
        fill="#ef7d57"
      />
      {/* Hover: each browser says hi (design: .eg .bub). */}
      <g className={styles.extra}>
        <g className={styles.pop} style={{ '--d': '0s' } as CSSProperties}>
          <rect x="13" y="16" width="16" height="9" fill="#f4f4f4" />
          <rect x="20" y="25" width="2" height="2" fill="#f4f4f4" />
          <text
            x="21"
            y="22.5"
            fontFamily="Courier New,monospace"
            fontWeight="700"
            fontSize="5"
            fill="#1a1c2c"
            textAnchor="middle"
          >
            HI
          </text>
        </g>
        <g className={styles.pop} style={{ '--d': '0.25s' } as CSSProperties}>
          <rect x="72" y="16" width="16" height="9" fill="#f4f4f4" />
          <rect x="79" y="25" width="2" height="2" fill="#f4f4f4" />
          <text
            x="80"
            y="22.5"
            fontFamily="Courier New,monospace"
            fontWeight="700"
            fontSize="5"
            fill="#1a1c2c"
            textAnchor="middle"
          >
            HI
          </text>
        </g>
        <g className={styles.pop} style={{ '--d': '0.5s' } as CSSProperties}>
          <rect x="131" y="16" width="16" height="9" fill="#f4f4f4" />
          <rect x="138" y="25" width="2" height="2" fill="#f4f4f4" />
          <text
            x="139"
            y="22.5"
            fontFamily="Courier New,monospace"
            fontWeight="700"
            fontSize="5"
            fill="#1a1c2c"
            textAnchor="middle"
          >
            HI
          </text>
        </g>
      </g>
      <text
        x="80"
        y="12"
        fontFamily="Courier New,monospace"
        fontSize="6"
        fontWeight="700"
        fill="#f4f4f4"
        textAnchor="middle"
      >
        P2P NO SERVER
      </text>
    </Frame>
  );
}

/** A magnifier scanning notes (design: Play, rag). */
export function RetrievalScene() {
  return (
    <Frame>
      <rect width="160" height="80" fill="#2b1a3d" />
      <rect x="6" y="20" width="3" height="14" fill="#b13e53" />
      <rect x="10" y="20" width="3" height="12" fill="#3b5dc9" />
      <rect x="14" y="20" width="3" height="15" fill="#ffcd75" />
      <rect x="18" y="20" width="3" height="11" fill="#38b764" />
      <rect x="142" y="20" width="3" height="13" fill="#ef7d57" />
      <rect x="146" y="20" width="3" height="15" fill="#41a6f6" />
      <rect x="150" y="20" width="3" height="12" fill="#a7f070" />
      <rect x="154" y="20" width="3" height="14" fill="#b13e53" />
      <rect
        className={styles.blk2}
        x="12"
        y="8"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="50"
        y="5"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="96"
        y="9"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="140"
        y="6"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="30"
        y="14"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="120"
        y="14"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect x="0" y="66" width="160" height="2" fill="#94b0c2" />
      <rect x="0" y="68" width="160" height="12" fill="#566c86" />
      <rect x="0" y="70" width="8" height="1" fill="#333c57" />
      <rect x="4" y="74" width="8" height="1" fill="#333c57" />
      <rect x="16" y="70" width="8" height="1" fill="#333c57" />
      <rect x="20" y="74" width="8" height="1" fill="#333c57" />
      <rect x="32" y="70" width="8" height="1" fill="#333c57" />
      <rect x="36" y="74" width="8" height="1" fill="#333c57" />
      <rect x="48" y="70" width="8" height="1" fill="#333c57" />
      <rect x="52" y="74" width="8" height="1" fill="#333c57" />
      <rect x="64" y="70" width="8" height="1" fill="#333c57" />
      <rect x="68" y="74" width="8" height="1" fill="#333c57" />
      <rect x="80" y="70" width="8" height="1" fill="#333c57" />
      <rect x="84" y="74" width="8" height="1" fill="#333c57" />
      <rect x="96" y="70" width="8" height="1" fill="#333c57" />
      <rect x="100" y="74" width="8" height="1" fill="#333c57" />
      <rect x="112" y="70" width="8" height="1" fill="#333c57" />
      <rect x="116" y="74" width="8" height="1" fill="#333c57" />
      <rect x="128" y="70" width="8" height="1" fill="#333c57" />
      <rect x="132" y="74" width="8" height="1" fill="#333c57" />
      <rect x="144" y="70" width="8" height="1" fill="#333c57" />
      <rect x="148" y="74" width="8" height="1" fill="#333c57" />
      <rect x="0" y="66" width="160" height="1" fill="#f4f4f4" />
      <rect x="10" y="22" width="24" height="34" fill="#f4f4f4" />
      <rect x="26" y="22" width="8" height="8" fill="#94b0c2" />
      <rect x="10" y="22" width="24" height="1" fill="#94b0c2" />
      <rect x="14" y="33" width="16" height="2" fill="#94b0c2" />
      <rect x="14" y="39" width="12" height="2" fill="#94b0c2" />
      <rect x="14" y="45" width="16" height="2" fill="#94b0c2" />
      <rect x="14" y="51" width="9" height="2" fill="#94b0c2" />
      <rect
        className={styles.blk}
        x="14"
        y="39"
        width="12"
        height="2"
        fill="#b13e53"
      />
      <rect
        className={styles.blk2}
        x="14"
        y="51"
        width="9"
        height="2"
        fill="#b13e53"
      />
      <g className={styles.mg}>
        <rect x="42" y="22" width="10" height="2" fill="#ffcd75" />
        <rect x="42" y="32" width="10" height="2" fill="#ffcd75" />
        <rect x="40" y="24" width="2" height="8" fill="#ffcd75" />
        <rect x="52" y="24" width="2" height="8" fill="#ffcd75" />
        <rect x="54" y="34" width="2" height="2" fill="#ef7d57" />
        <rect x="56" y="36" width="3" height="2" fill="#ef7d57" />
        <rect x="43" y="25" width="3" height="2" fill="#73eff7" />
      </g>
      <rect x="60" y="38" width="2" height="2" fill="#566c86" />
      <rect x="65" y="38" width="2" height="2" fill="#566c86" />
      <rect x="70" y="38" width="2" height="2" fill="#566c86" />
      <rect x="75" y="38" width="2" height="2" fill="#566c86" />
      <rect x="80" y="38" width="2" height="2" fill="#566c86" />
      <rect x="85" y="38" width="2" height="2" fill="#566c86" />
      <rect x="90" y="38" width="2" height="2" fill="#566c86" />
      <rect x="94" y="24" width="58" height="32" fill="#f4f4f4" />
      <rect x="95" y="25" width="56" height="30" fill="#94b0c2" />
      <rect x="96" y="26" width="54" height="28" fill="#29366f" />
      <rect x="98" y="28" width="50" height="1" fill="#3b5dc9" />
      <rect
        className={styles.tw}
        x="100"
        y="33"
        width="44"
        height="3"
        fill="#a7f070"
      />
      <rect
        className={`${styles.tw} ${styles.tw2}`}
        x="100"
        y="40"
        width="30"
        height="3"
        fill="#a7f070"
      />
      <rect
        className={styles.tw}
        x="100"
        y="47"
        width="36"
        height="3"
        fill="#73eff7"
      />
      <rect
        className={styles.blk}
        x="140"
        y="50"
        width="4"
        height="3"
        fill="#ffcd75"
      />
      {/* Hover: the note is checked and the answer cited (design: .eg). */}
      <g className={styles.extra}>
        <g className={styles.pop} style={{ '--d': '0s' } as CSSProperties}>
          <rect x="27" y="47" width="9" height="9" fill="#38b764" />
          <rect x="27" y="47" width="9" height="1" fill="#a7f070" />
          <rect x="29" y="52" width="1" height="1" fill="#f4f4f4" />
          <rect x="30" y="53" width="1" height="1" fill="#f4f4f4" />
          <rect x="31" y="52" width="1" height="1" fill="#f4f4f4" />
          <rect x="32" y="51" width="1" height="1" fill="#f4f4f4" />
          <rect x="33" y="50" width="1" height="1" fill="#f4f4f4" />
        </g>
        <g className={styles.pop} style={{ '--d': '0.3s' } as CSSProperties}>
          <text
            x="148"
            y="31"
            fontFamily="Courier New,monospace"
            fontWeight="700"
            fontSize="5"
            fill="#ffcd75"
            textAnchor="end"
          >
            [1] CITED
          </text>
        </g>
      </g>
      <text
        x="80"
        y="12"
        fontFamily="Courier New,monospace"
        fontSize="6"
        fontWeight="700"
        fill="#f4f4f4"
        textAnchor="middle"
      >
        ASK ANSWER CITE
      </text>
    </Frame>
  );
}

/** A coin running push to deploy (design: Play, arch). */
export function PipelineScene() {
  return (
    <Frame>
      <rect width="160" height="80" fill="#29366f" />
      <rect y="30" width="160" height="14" fill="#5d275d" />
      <rect y="44" width="160" height="12" fill="#b13e53" />
      <rect y="56" width="160" height="10" fill="#ef7d57" />
      <rect x="62" y="48" width="36" height="18" fill="#ffcd75" />
      <rect x="66" y="44" width="28" height="4" fill="#ffcd75" />
      <rect x="72" y="40" width="16" height="4" fill="#ffcd75" />
      <rect
        className={styles.blk2}
        x="12"
        y="8"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="50"
        y="5"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="96"
        y="9"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="140"
        y="6"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="30"
        y="14"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="120"
        y="14"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect x="0" y="66" width="160" height="2" fill="#ffcd75" />
      <rect x="0" y="68" width="160" height="12" fill="#733e39" />
      <rect x="0" y="70" width="8" height="1" fill="#3e2731" />
      <rect x="4" y="74" width="8" height="1" fill="#3e2731" />
      <rect x="16" y="70" width="8" height="1" fill="#3e2731" />
      <rect x="20" y="74" width="8" height="1" fill="#3e2731" />
      <rect x="32" y="70" width="8" height="1" fill="#3e2731" />
      <rect x="36" y="74" width="8" height="1" fill="#3e2731" />
      <rect x="48" y="70" width="8" height="1" fill="#3e2731" />
      <rect x="52" y="74" width="8" height="1" fill="#3e2731" />
      <rect x="64" y="70" width="8" height="1" fill="#3e2731" />
      <rect x="68" y="74" width="8" height="1" fill="#3e2731" />
      <rect x="80" y="70" width="8" height="1" fill="#3e2731" />
      <rect x="84" y="74" width="8" height="1" fill="#3e2731" />
      <rect x="96" y="70" width="8" height="1" fill="#3e2731" />
      <rect x="100" y="74" width="8" height="1" fill="#3e2731" />
      <rect x="112" y="70" width="8" height="1" fill="#3e2731" />
      <rect x="116" y="74" width="8" height="1" fill="#3e2731" />
      <rect x="128" y="70" width="8" height="1" fill="#3e2731" />
      <rect x="132" y="74" width="8" height="1" fill="#3e2731" />
      <rect x="144" y="70" width="8" height="1" fill="#3e2731" />
      <rect x="148" y="74" width="8" height="1" fill="#3e2731" />
      <rect x="0" y="66" width="160" height="1" fill="#ef7d57" />
      <g className={styles.hop} style={{ '--d': '0s' } as CSSProperties}>
        <rect x="6" y="26" width="30" height="26" fill="#29366f" />
        <rect x="6" y="26" width="30" height="24" fill="#3b5dc9" />
        <rect x="6" y="26" width="30" height="2" fill="#73eff7" />
        <rect x="6" y="26" width="2" height="24" fill="#73eff7" />
        <rect x="34" y="28" width="2" height="22" fill="#29366f" />
        <rect x="6" y="50" width="30" height="2" fill="#1a1c2c" />
        <text
          x="21"
          y="42"
          fontFamily="Courier New,monospace"
          fontSize="6"
          fontWeight="700"
          fill="#f4f4f4"
          textAnchor="middle"
        >
          CRON
        </text>
      </g>
      <g className={styles.hop} style={{ '--d': '0.2s' } as CSSProperties}>
        <rect x="46" y="26" width="30" height="26" fill="#5d275d" />
        <rect x="46" y="26" width="30" height="24" fill="#b13e53" />
        <rect x="46" y="26" width="30" height="2" fill="#ef7d57" />
        <rect x="46" y="26" width="2" height="24" fill="#ef7d57" />
        <rect x="74" y="28" width="2" height="22" fill="#5d275d" />
        <rect x="46" y="50" width="30" height="2" fill="#1a1c2c" />
        <text
          x="61"
          y="42"
          fontFamily="Courier New,monospace"
          fontSize="6"
          fontWeight="700"
          fill="#f4f4f4"
          textAnchor="middle"
        >
          HOOK
        </text>
      </g>
      <g className={styles.hop} style={{ '--d': '0.4s' } as CSSProperties}>
        <rect x="86" y="26" width="30" height="26" fill="#b13e53" />
        <rect x="86" y="26" width="30" height="24" fill="#ef7d57" />
        <rect x="86" y="26" width="30" height="2" fill="#ffcd75" />
        <rect x="86" y="26" width="2" height="24" fill="#ffcd75" />
        <rect x="114" y="28" width="2" height="22" fill="#b13e53" />
        <rect x="86" y="50" width="30" height="2" fill="#1a1c2c" />
        <text
          x="101"
          y="42"
          fontFamily="Courier New,monospace"
          fontSize="6"
          fontWeight="700"
          fill="#f4f4f4"
          textAnchor="middle"
        >
          BUILD
        </text>
      </g>
      <g className={styles.hop} style={{ '--d': '0.6s' } as CSSProperties}>
        <rect x="126" y="26" width="30" height="26" fill="#3e2731" />
        <rect x="126" y="26" width="30" height="24" fill="#38b764" />
        <rect x="126" y="26" width="30" height="2" fill="#a7f070" />
        <rect x="126" y="26" width="2" height="24" fill="#a7f070" />
        <rect x="154" y="28" width="2" height="22" fill="#3e2731" />
        <rect x="126" y="50" width="30" height="2" fill="#1a1c2c" />
        <text
          x="141"
          y="42"
          fontFamily="Courier New,monospace"
          fontSize="6"
          fontWeight="700"
          fill="#f4f4f4"
          textAnchor="middle"
        >
          LIVE
        </text>
      </g>
      <g className={styles.coin}>
        <rect x="0" y="12" width="6" height="6" fill="#ffcd75" />
        <rect x="1" y="13" width="4" height="4" fill="#ef7d57" />
        <rect x="2" y="14" width="2" height="2" fill="#ffcd75" />
        {/* Hover: a sparkle trail behind the coin (design: .sk). */}
        <rect
          className={styles.spark}
          style={{ '--d': '0s' } as CSSProperties}
          x="-3"
          y="14"
          width="1"
          height="1"
          fill="#f4f4f4"
        />
        <rect
          className={styles.spark}
          style={{ '--d': '0.15s' } as CSSProperties}
          x="-6"
          y="12"
          width="2"
          height="2"
          fill="#ffcd75"
        />
        <rect
          className={styles.spark}
          style={{ '--d': '0.3s' } as CSSProperties}
          x="-5"
          y="17"
          width="1"
          height="1"
          fill="#73eff7"
        />
        <rect
          className={styles.spark}
          style={{ '--d': '0.45s' } as CSSProperties}
          x="-9"
          y="15"
          width="2"
          height="2"
          fill="#ffcd75"
        />
        <rect
          className={styles.spark}
          style={{ '--d': '0.6s' } as CSSProperties}
          x="-12"
          y="13"
          width="1"
          height="1"
          fill="#f4f4f4"
        />
        <rect
          className={styles.spark}
          style={{ '--d': '0.75s' } as CSSProperties}
          x="-13"
          y="17"
          width="1"
          height="1"
          fill="#73eff7"
        />
        <g className={styles.spark} style={{ '--d': '0.2s' } as CSSProperties}>
          <rect x="-8" y="10" width="1" height="3" fill="#f4f4f4" />
          <rect x="-9" y="11" width="3" height="1" fill="#f4f4f4" />
        </g>
      </g>
      <text
        x="80"
        y="12"
        fontFamily="Courier New,monospace"
        fontSize="6"
        fontWeight="700"
        fill="#f4f4f4"
        textAnchor="middle"
      >
        PUSH TO PROD 1UP
      </text>
      {/* Hover: LIVE flashes and pops confetti and a 1UP (design: .eg). */}
      <g className={styles.extra}>
        <rect
          className={styles.flash}
          x="126"
          y="26"
          width="30"
          height="24"
          fill="#f4f4f4"
        />
        <rect
          className={styles.confetti}
          style={
            {
              '--x': '-16px',
              '--y': '-18px',
              animationDelay: '0s',
            } as CSSProperties
          }
          x="140"
          y="28"
          width="2"
          height="2"
          fill="#ffcd75"
        />
        <rect
          className={styles.confetti}
          style={
            {
              '--x': '-8px',
              '--y': '-24px',
              animationDelay: '0.05s',
            } as CSSProperties
          }
          x="140"
          y="28"
          width="2"
          height="2"
          fill="#ef7d57"
        />
        <rect
          className={styles.confetti}
          style={
            {
              '--x': '0px',
              '--y': '-26px',
              animationDelay: '0.1s',
            } as CSSProperties
          }
          x="140"
          y="28"
          width="2"
          height="2"
          fill="#73eff7"
        />
        <rect
          className={styles.confetti}
          style={
            {
              '--x': '8px',
              '--y': '-24px',
              animationDelay: '0.15s',
            } as CSSProperties
          }
          x="140"
          y="28"
          width="2"
          height="2"
          fill="#a7f070"
        />
        <rect
          className={styles.confetti}
          style={
            {
              '--x': '16px',
              '--y': '-18px',
              animationDelay: '0.2s',
            } as CSSProperties
          }
          x="140"
          y="28"
          width="2"
          height="2"
          fill="#f4f4f4"
        />
        <rect
          className={styles.confetti}
          style={
            {
              '--x': '-22px',
              '--y': '-8px',
              animationDelay: '0.25s',
            } as CSSProperties
          }
          x="140"
          y="28"
          width="2"
          height="2"
          fill="#ff5fa2"
        />
        <rect
          className={styles.confetti}
          style={
            {
              '--x': '22px',
              '--y': '-8px',
              animationDelay: '0.3s',
            } as CSSProperties
          }
          x="140"
          y="28"
          width="2"
          height="2"
          fill="#41a6f6"
        />
        <rect
          className={styles.confetti}
          style={
            {
              '--x': '4px',
              '--y': '-14px',
              animationDelay: '0.35s',
            } as CSSProperties
          }
          x="140"
          y="28"
          width="2"
          height="2"
          fill="#ffcd75"
        />
        <text
          className={styles.up}
          x="141"
          y="25"
          fontFamily="Courier New,monospace"
          fontWeight="700"
          fontSize="5"
          fill="#a7f070"
          textAnchor="middle"
        >
          +1UP
        </text>
      </g>
    </Frame>
  );
}

const scenes = {
  'peer-to-peer': PeerToPeerScene,
  retrieval: RetrievalScene,
  pipeline: PipelineScene,
} as const;

/**
 * Pixel-art illustration by name, for content-driven cards.
 *
 * @param scene - Which scene to draw.
 */
export function PixelArt({ scene }: { scene: PixelScene }) {
  const Scene = scenes[scene];
  return <Scene />;
}
