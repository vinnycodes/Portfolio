// Pixel-art scenes for Meltwater's highlights, converted from the
// design's inline SVGs (design: #work .cg .viz.px). Decorative; they share
// the frame, stepped loops and reduced-motion rules of PixelArt.

import { cn } from '@/lib/cn';
import type { HighlightScene } from '@/types/content';

import { Frame } from '../Play/PixelArt';
import styles from '../Play/PixelArt.module.scss';
import summit from './Summit.module.scss';

/** Cache-first page builds cutting the hosting bill. */
function CacheFirstScene() {
  return (
    <Frame>
      <rect x="0" y="0" width="160" height="80" fill="#1a1c2c" />
      <rect
        className={styles.blk2}
        x="10"
        y="8"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="30"
        y="15"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="131"
        y="7"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="150"
        y="15"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="118"
        y="18"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect x="0" y="66" width="160" height="2" fill="#a7f070" />
      <rect x="0" y="68" width="160" height="12" fill="#38b764" />
      <rect x="4" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="20" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="36" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="52" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="68" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="84" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="100" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="116" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="132" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="148" y="74" width="8" height="1" fill="#1a1c2c" />
      <text
        x="80"
        y="14"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="6"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        CACHE FIRST
      </text>
      <rect x="8" y="30" width="14" height="36" fill="#333c57" />
      <rect x="9" y="31" width="12" height="34" fill="#1a1c2c" />
      <rect x="11" y="33" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk2}
        x="18"
        y="33"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="11" y="38" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk}
        x="18"
        y="38"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="11" y="43" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk2}
        x="18"
        y="43"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="11" y="48" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk}
        x="18"
        y="48"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="11" y="53" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk2}
        x="18"
        y="53"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="11" y="58" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk}
        x="18"
        y="58"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="25" y="30" width="14" height="36" fill="#333c57" />
      <rect x="26" y="31" width="12" height="34" fill="#1a1c2c" />
      <rect x="28" y="33" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk2}
        x="35"
        y="33"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="28" y="38" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk}
        x="35"
        y="38"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="28" y="43" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk2}
        x="35"
        y="43"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="28" y="48" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk}
        x="35"
        y="48"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="28" y="53" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk2}
        x="35"
        y="53"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="28" y="58" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk}
        x="35"
        y="58"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="42" y="34" width="14" height="32" fill="#333c57" />
      <rect x="43" y="35" width="12" height="30" fill="#1a1c2c" />
      <rect x="45" y="37" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk2}
        x="52"
        y="37"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="45" y="42" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk}
        x="52"
        y="42"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="45" y="47" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk2}
        x="52"
        y="47"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="45" y="52" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk}
        x="52"
        y="52"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="45" y="57" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk2}
        x="52"
        y="57"
        width="1"
        height="2"
        fill="#b13e53"
      />
      <rect x="62" y="48" width="2" height="1" fill="#566c86" />
      <rect x="67" y="48" width="2" height="1" fill="#566c86" />
      <rect x="68" y="34" width="24" height="32" fill="#ffcd75" />
      <rect x="70" y="36" width="20" height="28" fill="#ef7d57" />
      <text
        x="80"
        y="53"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="5"
        textAnchor="middle"
        fill="#1a1c2c"
      >
        CACHE
      </text>
      <rect
        className={styles.pk1}
        x="58"
        y="46"
        width="5"
        height="5"
        fill="#73eff7"
      />
      <rect x="94" y="48" width="2" height="1" fill="#566c86" />
      <rect x="99" y="48" width="2" height="1" fill="#566c86" />
      <rect x="104" y="48" width="2" height="1" fill="#566c86" />
      <rect x="109" y="48" width="2" height="1" fill="#566c86" />
      <rect x="114" y="48" width="2" height="1" fill="#566c86" />
      <rect
        className={styles.pk1}
        x="94"
        y="46"
        width="4"
        height="4"
        fill="#a7f070"
      />
      <rect x="130" y="38" width="14" height="28" fill="#566c86" />
      <rect x="131" y="39" width="12" height="26" fill="#1a1c2c" />
      <rect x="133" y="41" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk2}
        x="140"
        y="41"
        width="1"
        height="2"
        fill="#a7f070"
      />
      <rect x="133" y="46" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk}
        x="140"
        y="46"
        width="1"
        height="2"
        fill="#a7f070"
      />
      <rect x="133" y="51" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk2}
        x="140"
        y="51"
        width="1"
        height="2"
        fill="#a7f070"
      />
      <rect x="133" y="56" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk}
        x="140"
        y="56"
        width="1"
        height="2"
        fill="#a7f070"
      />
      <rect x="133" y="61" width="5" height="2" fill="#333c57" />
      <rect
        className={styles.blk2}
        x="140"
        y="61"
        width="1"
        height="2"
        fill="#a7f070"
      />
      <rect
        className={styles.mg}
        x="118"
        y="58"
        width="8"
        height="8"
        fill="#ffcd75"
      />
      <rect
        className={styles.mg}
        x="120"
        y="60"
        width="4"
        height="4"
        fill="#ef7d57"
      />
    </Frame>
  );
}

/** Many repositories folding into one. */
function MonorepoScene() {
  return (
    <Frame>
      <rect x="0" y="0" width="160" height="80" fill="#29366f" />
      <rect
        className={styles.blk2}
        x="10"
        y="8"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="30"
        y="15"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="131"
        y="7"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="150"
        y="15"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="118"
        y="18"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect x="0" y="66" width="160" height="2" fill="#73eff7" />
      <rect x="0" y="68" width="160" height="12" fill="#3b5dc9" />
      <rect x="4" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="20" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="36" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="52" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="68" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="84" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="100" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="116" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="132" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="148" y="74" width="8" height="1" fill="#1a1c2c" />
      <text
        x="80"
        y="14"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="6"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        MANY REPOS, ONE HOME
      </text>
      <rect x="8" y="24" width="14" height="11" fill="#b13e53" />
      <rect x="10" y="26" width="10" height="2" fill="#f4f4f4" />
      <rect x="10" y="30" width="6" height="1" fill="#1a1c2c" />
      <rect x="28" y="30" width="14" height="11" fill="#ef7d57" />
      <rect x="30" y="32" width="10" height="2" fill="#f4f4f4" />
      <rect x="30" y="36" width="6" height="1" fill="#1a1c2c" />
      <rect x="8" y="40" width="14" height="11" fill="#38b764" />
      <rect x="10" y="42" width="10" height="2" fill="#f4f4f4" />
      <rect x="10" y="46" width="6" height="1" fill="#1a1c2c" />
      <rect x="28" y="46" width="14" height="11" fill="#5d275d" />
      <rect x="30" y="48" width="10" height="2" fill="#f4f4f4" />
      <rect x="30" y="52" width="6" height="1" fill="#1a1c2c" />
      <rect x="8" y="55" width="14" height="11" fill="#41a6f6" />
      <rect x="10" y="57" width="10" height="2" fill="#f4f4f4" />
      <rect x="10" y="61" width="6" height="1" fill="#1a1c2c" />
      <rect x="50" y="42" width="2" height="1" fill="#94b0c2" />
      <rect x="55" y="42" width="2" height="1" fill="#94b0c2" />
      <rect x="60" y="42" width="2" height="1" fill="#94b0c2" />
      <rect x="65" y="42" width="2" height="1" fill="#94b0c2" />
      <rect x="70" y="42" width="2" height="1" fill="#94b0c2" />
      <rect x="75" y="42" width="2" height="1" fill="#94b0c2" />
      <rect x="80" y="42" width="2" height="1" fill="#94b0c2" />
      <rect x="85" y="42" width="2" height="1" fill="#94b0c2" />
      <rect
        className={styles.pk1}
        x="52"
        y="39"
        width="6"
        height="6"
        fill="#ffcd75"
      />
      <rect
        className={styles.pk2}
        x="52"
        y="47"
        width="6"
        height="6"
        fill="#a7f070"
      />
      <rect x="98" y="24" width="50" height="42" fill="#566c86" />
      <rect x="100" y="26" width="46" height="38" fill="#1a1c2c" />
      <rect x="100" y="26" width="46" height="6" fill="#ffcd75" />
      <text
        x="123"
        y="31"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="5"
        textAnchor="middle"
        fill="#1a1c2c"
      >
        MONOREPO
      </text>
      <rect
        className={styles.tw}
        x="104"
        y="36"
        width="16"
        height="3"
        fill="#a7f070"
      />
      <rect
        className={cn(styles.tw, styles.tw2)}
        x="104"
        y="42"
        width="28"
        height="3"
        fill="#73eff7"
      />
      <rect
        className={styles.tw}
        x="104"
        y="48"
        width="22"
        height="3"
        fill="#ef7d57"
      />
      <rect
        className={cn(styles.tw, styles.tw2)}
        x="104"
        y="54"
        width="34"
        height="3"
        fill="#f4f4f4"
      />
    </Frame>
  );
}

/** Marketing and sales systems passing records. */
function ConnectedScene() {
  return (
    <Frame>
      <rect x="0" y="0" width="160" height="80" fill="#5d275d" />
      <rect
        className={styles.blk2}
        x="10"
        y="8"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="30"
        y="15"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="131"
        y="7"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="150"
        y="15"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="118"
        y="18"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect x="0" y="66" width="160" height="2" fill="#ef7d57" />
      <rect x="0" y="68" width="160" height="12" fill="#b13e53" />
      <rect x="4" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="20" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="36" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="52" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="68" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="84" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="100" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="116" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="132" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="148" y="74" width="8" height="1" fill="#1a1c2c" />
      <text
        x="80"
        y="14"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="6"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        ONE FORM, EVERY SYSTEM
      </text>
      <rect x="8" y="28" width="34" height="34" fill="#f4f4f4" />
      <rect x="11" y="32" width="20" height="2" fill="#566c86" />
      <rect x="11" y="37" width="28" height="5" fill="#94b0c2" />
      <rect x="11" y="45" width="28" height="5" fill="#94b0c2" />
      <rect x="11" y="54" width="16" height="5" fill="#38b764" />
      <rect x="44" y="45" width="2" height="1" fill="#94b0c2" />
      <rect x="49" y="45" width="2" height="1" fill="#94b0c2" />
      <rect x="54" y="45" width="2" height="1" fill="#94b0c2" />
      <rect x="59" y="45" width="2" height="1" fill="#94b0c2" />
      <rect
        className={styles.pk1}
        x="44"
        y="43"
        width="4"
        height="4"
        fill="#ffcd75"
      />
      <rect x="66" y="36" width="18" height="18" fill="#ffcd75" />
      <rect x="68" y="38" width="14" height="14" fill="#ef7d57" />
      <rect
        className={styles.blk}
        x="73"
        y="43"
        width="4"
        height="4"
        fill="#f4f4f4"
      />
      <rect x="86" y="45" width="2" height="1" fill="#94b0c2" />
      <rect x="91" y="45" width="2" height="1" fill="#94b0c2" />
      <rect x="96" y="45" width="2" height="1" fill="#94b0c2" />
      <rect x="101" y="45" width="2" height="1" fill="#94b0c2" />
      <rect x="106" y="45" width="2" height="1" fill="#94b0c2" />
      <rect x="98" y="28" width="1" height="33" fill="#94b0c2" />
      <rect x="98" y="28" width="2" height="1" fill="#94b0c2" />
      <rect x="103" y="28" width="2" height="1" fill="#94b0c2" />
      <rect x="108" y="28" width="2" height="1" fill="#94b0c2" />
      <rect x="98" y="61" width="2" height="1" fill="#94b0c2" />
      <rect x="103" y="61" width="2" height="1" fill="#94b0c2" />
      <rect x="108" y="61" width="2" height="1" fill="#94b0c2" />
      <rect x="112" y="21" width="40" height="12" fill="#41a6f6" />
      <rect x="113" y="22" width="38" height="10" fill="#1a1c2c" />
      <rect x="113" y="22" width="38" height="2" fill="#41a6f6" />
      <text
        x="132.0"
        y="30"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="5"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        CRM
      </text>
      <rect x="112" y="38" width="40" height="12" fill="#a7f070" />
      <rect x="113" y="39" width="38" height="10" fill="#1a1c2c" />
      <rect x="113" y="39" width="38" height="2" fill="#a7f070" />
      <text
        x="132.0"
        y="47"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="5"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        EMAIL
      </text>
      <rect x="112" y="53" width="40" height="12" fill="#ffcd75" />
      <rect x="113" y="54" width="38" height="10" fill="#1a1c2c" />
      <rect x="113" y="54" width="38" height="2" fill="#ffcd75" />
      <text
        x="132.0"
        y="62"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="5"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        DATA
      </text>
    </Frame>
  );
}

/** Checks running without a supervisor. */
function StandardsScene() {
  return (
    <Frame>
      <rect x="0" y="0" width="160" height="80" fill="#1a1c2c" />
      <rect
        className={styles.blk2}
        x="10"
        y="8"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="30"
        y="15"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="131"
        y="7"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="150"
        y="15"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="118"
        y="18"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect x="0" y="66" width="160" height="2" fill="#94b0c2" />
      <rect x="0" y="68" width="160" height="12" fill="#566c86" />
      <rect x="4" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="20" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="36" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="52" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="68" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="84" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="100" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="116" y="74" width="8" height="1" fill="#1a1c2c" />
      <rect x="132" y="71" width="8" height="1" fill="#1a1c2c" />
      <rect x="148" y="74" width="8" height="1" fill="#1a1c2c" />
      <text
        x="80"
        y="14"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="6"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        NOBODY IS CHECKING
      </text>
      <text
        x="52"
        y="28"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="5"
        textAnchor="end"
        fill="#f4f4f4"
      >
        SECURITY
      </text>
      <rect x="56" y="23" width="84" height="6" fill="#333c57" />
      <rect
        className={styles.tw}
        x="57"
        y="24"
        width="82"
        height="4"
        fill="#a7f070"
      />
      <rect
        className={styles.blk}
        x="144"
        y="24"
        width="4"
        height="4"
        fill="#a7f070"
      />
      <text
        x="52"
        y="38"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="5"
        textAnchor="end"
        fill="#f4f4f4"
      >
        ACCESS
      </text>
      <rect x="56" y="33" width="84" height="6" fill="#333c57" />
      <rect
        className={cn(styles.tw, styles.tw2)}
        x="57"
        y="34"
        width="82"
        height="4"
        fill="#73eff7"
      />
      <rect
        className={styles.blk}
        x="144"
        y="34"
        width="4"
        height="4"
        fill="#73eff7"
      />
      <text
        x="52"
        y="48"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="5"
        textAnchor="end"
        fill="#f4f4f4"
      >
        UPKEEP
      </text>
      <rect x="56" y="43" width="84" height="6" fill="#333c57" />
      <rect
        className={styles.tw}
        x="57"
        y="44"
        width="82"
        height="4"
        fill="#ffcd75"
      />
      <rect
        className={styles.blk}
        x="144"
        y="44"
        width="4"
        height="4"
        fill="#ffcd75"
      />
      <text
        x="52"
        y="58"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="5"
        textAnchor="end"
        fill="#f4f4f4"
      >
        SPEED
      </text>
      <rect x="56" y="53" width="84" height="6" fill="#333c57" />
      <rect
        className={cn(styles.tw, styles.tw2)}
        x="57"
        y="54"
        width="82"
        height="4"
        fill="#ef7d57"
      />
      <rect
        className={styles.blk}
        x="144"
        y="54"
        width="4"
        height="4"
        fill="#ef7d57"
      />
    </Frame>
  );
}

/**
 * Meltwater Summit: three teams climb to one summit while New York, Asia
 * and London share its flag, and early-bird pricing turns to regular.
 */
function SummitScene() {
  return (
    <Frame>
      <rect width="160" height="80" fill="#257179" />
      <rect
        className={styles.blk2}
        x="10"
        y="8"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="30"
        y="24"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="44"
        y="20"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="150"
        y="8"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="104"
        y="20"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect x="77" y="30" width="3" height="3" fill="#f4f4f4" />
      <rect x="80" y="30" width="3" height="3" fill="#94b0c2" />
      <rect x="74" y="33" width="6" height="3" fill="#f4f4f4" />
      <rect x="80" y="33" width="6" height="3" fill="#94b0c2" />
      <rect x="71" y="36" width="9" height="3" fill="#f4f4f4" />
      <rect x="80" y="36" width="9" height="3" fill="#94b0c2" />
      <rect x="68" y="39" width="12" height="3" fill="#94b0c2" />
      <rect x="80" y="39" width="12" height="3" fill="#566c86" />
      <rect x="65" y="42" width="15" height="3" fill="#94b0c2" />
      <rect x="80" y="42" width="15" height="3" fill="#566c86" />
      <rect x="62" y="45" width="18" height="3" fill="#94b0c2" />
      <rect x="80" y="45" width="18" height="3" fill="#566c86" />
      <rect x="59" y="48" width="21" height="3" fill="#94b0c2" />
      <rect x="80" y="48" width="21" height="3" fill="#566c86" />
      <rect x="56" y="51" width="24" height="3" fill="#94b0c2" />
      <rect x="80" y="51" width="24" height="3" fill="#566c86" />
      <rect x="53" y="54" width="27" height="3" fill="#94b0c2" />
      <rect x="80" y="54" width="27" height="3" fill="#566c86" />
      <rect x="50" y="57" width="30" height="3" fill="#94b0c2" />
      <rect x="80" y="57" width="30" height="3" fill="#566c86" />
      <rect x="47" y="60" width="33" height="3" fill="#94b0c2" />
      <rect x="80" y="60" width="33" height="3" fill="#566c86" />
      <rect x="44" y="63" width="36" height="3" fill="#94b0c2" />
      <rect x="80" y="63" width="36" height="3" fill="#566c86" />
      <rect x="79" y="18" width="1" height="12" fill="#f4f4f4" />
      <rect
        className={summit.summitFlag}
        x="80"
        y="18"
        width="11"
        height="6"
        fill="#ffcd75"
      />
      <g className={cn(summit.climber, summit.fromLeft)}>
        <rect x="74" y="28" width="3" height="2" fill="#1a1c2c" />
        <rect x="74" y="30" width="3" height="3" fill="#ef7d57" />
      </g>
      <g className={cn(summit.climber, summit.fromRight)}>
        <rect x="83" y="28" width="3" height="2" fill="#1a1c2c" />
        <rect x="83" y="30" width="3" height="3" fill="#41a6f6" />
      </g>
      <g className={cn(summit.climber, summit.fromFront)}>
        <rect x="78" y="28" width="3" height="2" fill="#1a1c2c" />
        <rect x="78" y="30" width="3" height="3" fill="#ff9dbd" />
      </g>
      <rect y="66" width="160" height="2" fill="#ffcd75" />
      <rect y="68" width="160" height="12" fill="#1a1c2c" />
      <rect x="23" y="32" width="1" height="8" fill="#f4f4f4" />
      <rect x="24" y="32" width="7" height="4" fill="#ef7d57" />
      <rect
        className={summit.shared}
        x="24"
        y="32"
        width="7"
        height="4"
        fill="#ffcd75"
      />
      <rect x="6" y="52" width="9" height="14" fill="#333c57" />
      <rect x="34" y="50" width="8" height="16" fill="#333c57" />
      <rect x="13" y="46" width="8" height="20" fill="#5d275d" />
      <rect x="27" y="48" width="8" height="18" fill="#5d275d" />
      <rect x="19" y="44" width="10" height="22" fill="#1a1c2c" />
      <rect x="21" y="40" width="6" height="4" fill="#1a1c2c" />
      <rect x="21" y="47" width="2" height="2" fill="#ffcd75" />
      <rect x="25" y="47" width="2" height="2" fill="#ffcd75" />
      <rect x="21" y="52" width="2" height="2" fill="#ffcd75" />
      <rect x="25" y="57" width="2" height="2" fill="#ffcd75" />
      <rect x="15" y="50" width="2" height="2" fill="#ffcd75" />
      <rect x="30" y="53" width="2" height="2" fill="#ffcd75" />
      <rect x="8" y="56" width="2" height="2" fill="#ffcd75" />
      <rect x="37" y="55" width="2" height="2" fill="#ffcd75" />
      <text
        x="24"
        y="76"
        fontSize="5"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        NEW YORK
      </text>
      <rect x="90" y="46" width="1" height="8" fill="#f4f4f4" />
      <rect x="91" y="46" width="7" height="4" fill="#ff9dbd" />
      <rect
        className={summit.shared}
        x="91"
        y="46"
        width="7"
        height="4"
        fill="#ffcd75"
      />
      <rect x="66" y="56" width="8" height="10" fill="#333c57" />
      <rect x="87" y="54" width="8" height="12" fill="#333c57" />
      <rect x="73" y="54" width="15" height="12" fill="#1a1c2c" />
      <rect x="75" y="50" width="11" height="4" fill="#1a1c2c" />
      <rect x="78" y="48" width="5" height="2" fill="#1a1c2c" />
      <rect x="76" y="57" width="2" height="2" fill="#ffcd75" />
      <rect x="80" y="57" width="2" height="2" fill="#ffcd75" />
      <rect x="84" y="57" width="2" height="2" fill="#ffcd75" />
      <rect x="78" y="61" width="2" height="2" fill="#ffcd75" />
      <rect x="82" y="61" width="2" height="2" fill="#ffcd75" />
      <rect x="69" y="59" width="2" height="2" fill="#ffcd75" />
      <rect x="90" y="58" width="2" height="2" fill="#ffcd75" />
      <text
        x="80"
        y="76"
        fontSize="5"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        ASIA
      </text>
      <rect x="133" y="32" width="1" height="8" fill="#f4f4f4" />
      <rect x="134" y="32" width="7" height="4" fill="#41a6f6" />
      <rect
        className={summit.shared}
        x="134"
        y="32"
        width="7"
        height="4"
        fill="#ffcd75"
      />
      <rect x="118" y="54" width="11" height="12" fill="#333c57" />
      <rect x="138" y="52" width="16" height="14" fill="#333c57" />
      <rect x="129" y="44" width="9" height="22" fill="#1a1c2c" />
      <rect x="131" y="40" width="5" height="4" fill="#1a1c2c" />
      <rect x="131" y="46" width="5" height="5" fill="#f4f4f4" />
      <rect x="133" y="47" width="1" height="2" fill="#1a1c2c" />
      <rect x="133" y="48" width="2" height="1" fill="#1a1c2c" />
      <rect x="131" y="55" width="2" height="2" fill="#ffcd75" />
      <rect x="135" y="55" width="2" height="2" fill="#ffcd75" />
      <rect x="131" y="60" width="2" height="2" fill="#ffcd75" />
      <rect x="121" y="58" width="2" height="2" fill="#ffcd75" />
      <rect x="125" y="58" width="2" height="2" fill="#ffcd75" />
      <rect x="141" y="56" width="2" height="2" fill="#ffcd75" />
      <rect x="146" y="56" width="2" height="2" fill="#ffcd75" />
      <rect x="150" y="60" width="2" height="2" fill="#ffcd75" />
      <text
        x="136"
        y="76"
        fontSize="5"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        LONDON
      </text>
      <rect x="112" y="19" width="42" height="11" fill="#f4f4f4" />
      <rect x="112" y="23" width="2" height="3" fill="#257179" />
      <rect x="152" y="23" width="2" height="3" fill="#257179" />
      <text
        className={summit.early}
        x="133"
        y="26.5"
        fontSize="5"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        textAnchor="middle"
        fill="#b13e53"
      >
        EARLY BIRD
      </text>
      <text
        className={summit.regular}
        x="133"
        y="26.5"
        fontSize="5"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        textAnchor="middle"
        fill="#1a1c2c"
      >
        REGULAR
      </text>
      <text
        x="80"
        y="13"
        fontSize="6"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        ONE SUMMIT, MANY CITIES
      </text>
    </Frame>
  );
}

const scenes = {
  'cache-first': CacheFirstScene,
  monorepo: MonorepoScene,
  connected: ConnectedScene,
  standards: StandardsScene,
  summit: SummitScene,
} as const;

/**
 * A Meltwater highlight's illustration by name.
 *
 * @param scene - Which scene to draw.
 */
export function HighlightArt({ scene }: { scene: HighlightScene }) {
  // A scene this build doesn't know yet (added in Prismic first) falls
  // back rather than breaking the page.
  const Scene = scenes[scene] ?? CacheFirstScene;
  return <Scene />;
}
