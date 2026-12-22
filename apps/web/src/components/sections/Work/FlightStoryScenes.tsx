// The FlightStory + VinnyBuilds project's three pixel scenes, converted
// from the redesign's preview. They fill the project's three panels (the
// first spans both columns) in place of screenshots, and lead its case
// study. Motion in FlightStoryScenes.module.scss.

import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { ProjectScenes } from '@/types/content';

import styles from '../Play/PixelArt.module.scss';
import scenes from './FlightStoryScenes.module.scss';

/**
 * A scene's frame. Cropped to its panel rather than letterboxed, as in the
 * design, so a wide panel trims the sky and floor.
 */
function Scene({
  viewBox,
  label,
  children,
}: {
  viewBox: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="crispEdges"
      role="img"
      aria-label={label}
      className={cn('size-full rounded-media', styles.scene)}
    >
      {children}
    </svg>
  );
}

/** Working with the founder: an idea said aloud goes live. */
function FounderScene() {
  return (
    <Scene
      viewBox="0 0 160 86"
      label="Two people in an office: one describes an idea, the other builds it, and it goes live on the screen between them"
    >
      <rect x="0" y="0" width="160" height="86" fill="#3b5dc9" />
      <rect
        className={styles.blk2}
        x="10"
        y="9"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="148"
        y="8"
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
        x="128"
        y="16"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <text
        x="80"
        y="11"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="6"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        FROM A CHAT TO SOMETHING LIVE
      </text>
      <rect x="0" y="76" width="160" height="2" fill="#73eff7" />
      <rect x="0" y="78" width="160" height="8" fill="#29366f" />
      <rect x="54" y="17" width="52" height="34" fill="#1a1c2c" />
      <rect x="56" y="19" width="48" height="30" fill="#333c57" />
      <rect x="78" y="51" width="4" height="2" fill="#1a1c2c" />
      <g className={scenes.a1}>
        <rect x="59" y="22" width="42" height="3" fill="#566c86" />
        <rect x="59" y="28" width="20" height="3" fill="#566c86" />
        <rect x="59" y="33" width="16" height="2" fill="#566c86" />
        <rect x="59" y="38" width="10" height="5" fill="#566c86" />
        <rect x="83" y="28" width="18" height="15" fill="#566c86" />
      </g>
      <g className={scenes.a2}>
        <rect x="56" y="19" width="48" height="30" fill="#f4f4f4" />
        <rect x="59" y="22" width="8" height="3" fill="#1a1c2c" />
        <rect x="90" y="22" width="4" height="3" fill="#94b0c2" />
        <rect x="96" y="22" width="4" height="3" fill="#94b0c2" />
        <rect x="59" y="28" width="20" height="3" fill="#94b0c2" />
        <rect x="59" y="33" width="16" height="2" fill="#94b0c2" />
        <rect x="59" y="38" width="10" height="5" fill="#94b0c2" />
        <rect x="83" y="28" width="18" height="15" fill="#94b0c2" />
      </g>
      <g className={scenes.a3}>
        <rect x="59" y="28" width="20" height="3" fill="#1a1c2c" />
        <rect x="59" y="33" width="16" height="2" fill="#566c86" />
      </g>
      <g className={scenes.a4}>
        <rect x="83" y="28" width="18" height="15" fill="#ff9dbd" />
        <rect x="83" y="37" width="18" height="6" fill="#b13e53" />
        <rect x="94" y="30" width="4" height="4" fill="#ffcd75" />
      </g>
      <g className={scenes.a5}>
        <rect x="59" y="38" width="10" height="5" fill="#ef7d57" />
      </g>
      <g className={scenes.a6}>
        <rect x="71" y="43" width="18" height="8" fill="#38b764" />
        <text
          x="80"
          y="49"
          fontFamily="ui-monospace,Menlo,monospace"
          fontWeight="700"
          fontSize="5"
          textAnchor="middle"
          fill="#f4f4f4"
        >
          LIVE
        </text>
      </g>
      <rect
        className={scenes.a7}
        x="56"
        y="17"
        width="2"
        height="2"
        fill="#ffcd75"
      />
      <rect
        className={scenes.a8}
        x="104"
        y="17"
        width="2"
        height="2"
        fill="#a7f070"
      />
      <rect
        className={scenes.a9}
        x="54"
        y="30"
        width="2"
        height="2"
        fill="#ff9dbd"
      />
      <rect
        className={scenes.a10}
        x="105"
        y="30"
        width="2"
        height="2"
        fill="#ffcd75"
      />
      <rect
        className={scenes.a11}
        x="56"
        y="46"
        width="2"
        height="2"
        fill="#a7f070"
      />
      <rect
        className={scenes.a12}
        x="104"
        y="46"
        width="2"
        height="2"
        fill="#ef7d57"
      />
      <rect x="24" y="64" width="4" height="12" fill="#1a1c2c" />
      <rect x="31" y="64" width="4" height="12" fill="#1a1c2c" />
      <rect x="23" y="75" width="6" height="2" fill="#f4f4f4" />
      <rect x="31" y="75" width="6" height="2" fill="#f4f4f4" />
      <rect x="23" y="48" width="13" height="17" fill="#1a1c2c" />
      <rect x="21" y="49" width="3" height="12" fill="#1a1c2c" />
      <rect x="21" y="61" width="3" height="2" fill="#a5673f" />
      <g className={scenes.a13}>
        <rect x="35" y="45" width="3" height="6" fill="#1a1c2c" />
        <rect x="37" y="41" width="3" height="6" fill="#1a1c2c" />
        <rect x="38" y="38" width="3" height="3" fill="#a5673f" />
      </g>
      <g className={scenes.a14}>
        <rect x="35" y="49" width="3" height="12" fill="#1a1c2c" />
        <rect x="35" y="61" width="3" height="2" fill="#a5673f" />
      </g>
      <rect x="24" y="36" width="10" height="11" fill="#a5673f" />
      <rect x="24" y="35" width="10" height="3" fill="#1a1c2c" />
      <rect x="24" y="38" width="1" height="2" fill="#1a1c2c" />
      <rect x="33" y="38" width="1" height="2" fill="#1a1c2c" />
      <rect x="24" y="44" width="10" height="3" fill="#1a1c2c" />
      <rect x="24" y="42" width="1" height="2" fill="#1a1c2c" />
      <rect x="33" y="42" width="1" height="2" fill="#1a1c2c" />
      <rect x="29" y="40" width="1" height="2" fill="#1a1c2c" />
      <rect x="32" y="40" width="1" height="2" fill="#1a1c2c" />
      <rect x="29" y="44" width="4" height="1" fill="#f4f4f4" />
      <rect
        className={scenes.a15}
        x="29"
        y="44"
        width="4"
        height="2"
        fill="#1a1c2c"
      />
      <g className={scenes.a16}>
        <rect x="7" y="17" width="30" height="13" fill="#f4f4f4" />
        <rect x="24" y="30" width="4" height="2" fill="#f4f4f4" />
        <rect x="26" y="32" width="2" height="1" fill="#f4f4f4" />
        <rect x="10" y="20" width="12" height="2" fill="#94b0c2" />
        <rect x="10" y="24" width="8" height="2" fill="#94b0c2" />
      </g>
      <g className={scenes.a17}>
        <rect x="28" y="19" width="6" height="5" fill="#ffcd75" />
        <rect x="29" y="24" width="4" height="1" fill="#ef7d57" />
        <rect x="30" y="25" width="2" height="1" fill="#1a1c2c" />
      </g>
      <rect x="126" y="50" width="18" height="15" fill="#29366f" />
      <rect x="132" y="50" width="6" height="2" fill="#41a6f6" />
      <rect x="134" y="52" width="2" height="3" fill="#41a6f6" />
      <rect x="130" y="38" width="10" height="11" fill="#7d4a2d" />
      <rect x="130" y="37" width="10" height="3" fill="#1a1c2c" />
      <rect x="130" y="40" width="1" height="2" fill="#1a1c2c" />
      <rect x="139" y="40" width="1" height="2" fill="#1a1c2c" />
      <rect x="130" y="46" width="10" height="3" fill="#1a1c2c" />
      <rect x="130" y="44" width="1" height="2" fill="#1a1c2c" />
      <rect x="139" y="44" width="1" height="2" fill="#1a1c2c" />
      <rect x="131" y="42" width="1" height="2" fill="#1a1c2c" />
      <rect x="134" y="42" width="1" height="2" fill="#1a1c2c" />
      <rect x="132" y="46" width="4" height="1" fill="#f4f4f4" />
      <g className={scenes.a18}>
        <g className={scenes.a19}>
          <rect x="122" y="56" width="6" height="3" fill="#29366f" />
          <rect x="119" y="57" width="4" height="2" fill="#7d4a2d" />
        </g>
        <g className={scenes.a20}>
          <rect x="126" y="59" width="6" height="3" fill="#29366f" />
          <rect x="121" y="60" width="6" height="2" fill="#7d4a2d" />
        </g>
      </g>
      <g className={scenes.a21}>
        <rect x="122" y="47" width="5" height="5" fill="#29366f" />
        <rect x="120" y="40" width="3" height="8" fill="#29366f" />
        <rect x="120" y="37" width="3" height="3" fill="#7d4a2d" />
        <rect x="143" y="47" width="4" height="5" fill="#29366f" />
        <rect x="146" y="40" width="3" height="8" fill="#29366f" />
        <rect x="146" y="37" width="3" height="3" fill="#7d4a2d" />
      </g>
      <rect x="108" y="62" width="46" height="3" fill="#ef7d57" />
      <rect x="111" y="65" width="3" height="11" fill="#b13e53" />
      <rect x="148" y="65" width="3" height="11" fill="#b13e53" />
      <rect x="112" y="52" width="2" height="9" fill="#94b0c2" />
      <rect x="112" y="60" width="12" height="2" fill="#94b0c2" />
      <rect x="146" y="57" width="4" height="5" fill="#f4f4f4" />
      <rect x="150" y="58" width="1" height="3" fill="#f4f4f4" />
    </Scene>
  );
}

/** The interview: every answer saved with its minute. */
function InterviewScene() {
  return (
    <Scene
      viewBox="0 0 160 104"
      label="A podcast interview at a round table: the guest on the left, the host on the right by a bookshelf, and each answer is saved as a note with its minute"
    >
      <rect x="0" y="0" width="160" height="80" fill="#3d4763" />
      <rect x="30" y="0" width="13" height="80" fill="#2f3857" />
      <rect x="107" y="0" width="11" height="80" fill="#2f3857" />
      <rect x="43" y="0" width="64" height="80" fill="#566c86" />
      <rect x="46" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="50" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="54" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="58" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="62" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="66" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="70" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="74" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="78" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="82" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="86" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="90" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="94" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="98" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="102" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="106" y="0" width="1" height="80" fill="#4a5d77" />
      <rect x="0" y="0" width="160" height="15" fill="#1a1c2c" />
      <text
        x="80"
        y="10"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="6"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        EVERY ANSWER HAS A SOURCE
      </text>
      <rect x="55" y="15" width="50" height="2" fill="#94b0c2" />
      <rect x="56" y="17" width="2" height="4" fill="#c8dbe6" />
      <rect
        className={styles.blk2}
        x="56"
        y="19"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="59" y="17" width="2" height="6" fill="#c8dbe6" />
      <rect
        className={styles.blk}
        x="59"
        y="21"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="62" y="17" width="2" height="5" fill="#c8dbe6" />
      <rect
        className={styles.blk2}
        x="62"
        y="20"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="65" y="17" width="2" height="7" fill="#c8dbe6" />
      <rect
        className={styles.blk}
        x="65"
        y="22"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="68" y="17" width="2" height="4" fill="#c8dbe6" />
      <rect
        className={styles.blk2}
        x="68"
        y="19"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="71" y="17" width="2" height="6" fill="#c8dbe6" />
      <rect
        className={styles.blk}
        x="71"
        y="21"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="74" y="17" width="2" height="5" fill="#c8dbe6" />
      <rect
        className={styles.blk2}
        x="74"
        y="20"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="77" y="17" width="2" height="7" fill="#c8dbe6" />
      <rect
        className={styles.blk}
        x="77"
        y="22"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="80" y="17" width="2" height="4" fill="#c8dbe6" />
      <rect
        className={styles.blk2}
        x="80"
        y="19"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="83" y="17" width="2" height="6" fill="#c8dbe6" />
      <rect
        className={styles.blk}
        x="83"
        y="21"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="86" y="17" width="2" height="5" fill="#c8dbe6" />
      <rect
        className={styles.blk2}
        x="86"
        y="20"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="89" y="17" width="2" height="7" fill="#c8dbe6" />
      <rect
        className={styles.blk}
        x="89"
        y="22"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="92" y="17" width="2" height="4" fill="#c8dbe6" />
      <rect
        className={styles.blk2}
        x="92"
        y="19"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="95" y="17" width="2" height="6" fill="#c8dbe6" />
      <rect
        className={styles.blk}
        x="95"
        y="21"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="98" y="17" width="2" height="5" fill="#c8dbe6" />
      <rect
        className={styles.blk2}
        x="98"
        y="20"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="101" y="17" width="2" height="7" fill="#c8dbe6" />
      <rect
        className={styles.blk}
        x="101"
        y="22"
        width="1"
        height="2"
        fill="#f4f4f4"
      />
      <rect x="9" y="40" width="6" height="9" fill="#1a1c2c" />
      <rect x="8" y="42" width="1" height="5" fill="#ffcd75" />
      <rect x="15" y="42" width="1" height="5" fill="#ffcd75" />
      <rect x="10" y="37" width="4" height="3" fill="#6b6a78" />
      <rect x="10" y="49" width="4" height="3" fill="#6b6a78" />
      <rect x="139" y="24" width="21" height="56" fill="#1a1c2c" />
      <rect x="140" y="36" width="20" height="1" fill="#94b0c2" />
      <rect x="141" y="35" width="19" height="1" fill="#ffcd75" />
      <rect x="144" y="29" width="4" height="6" fill="#ef7d57" />
      <rect
        className={styles.blk}
        x="145"
        y="31"
        width="2"
        height="3"
        fill="#ffcd75"
      />
      <rect x="152" y="31" width="6" height="4" fill="#566c86" />
      <rect x="140" y="48" width="20" height="1" fill="#94b0c2" />
      <rect x="141" y="40" width="2" height="8" fill="#f4f4f4" />
      <rect x="143" y="42" width="2" height="6" fill="#94b0c2" />
      <rect x="145" y="40" width="2" height="8" fill="#b13e53" />
      <rect x="147" y="41" width="2" height="7" fill="#41a6f6" />
      <rect x="149" y="41" width="2" height="7" fill="#257179" />
      <rect x="151" y="40" width="2" height="8" fill="#ef7d57" />
      <rect x="153" y="42" width="2" height="6" fill="#ffcd75" />
      <rect x="155" y="40" width="2" height="8" fill="#ff9dbd" />
      <rect x="157" y="41" width="2" height="7" fill="#f4f4f4" />
      <rect x="140" y="60" width="20" height="1" fill="#94b0c2" />
      <rect x="141" y="54" width="2" height="6" fill="#ffcd75" />
      <rect x="143" y="52" width="2" height="8" fill="#ff9dbd" />
      <rect x="145" y="53" width="2" height="7" fill="#f4f4f4" />
      <rect x="147" y="53" width="2" height="7" fill="#94b0c2" />
      <rect x="149" y="52" width="2" height="8" fill="#b13e53" />
      <rect x="151" y="54" width="2" height="6" fill="#41a6f6" />
      <rect x="153" y="52" width="2" height="8" fill="#257179" />
      <rect x="155" y="53" width="2" height="7" fill="#ef7d57" />
      <rect x="157" y="53" width="2" height="7" fill="#ffcd75" />
      <rect x="140" y="72" width="20" height="1" fill="#94b0c2" />
      <rect x="141" y="64" width="2" height="8" fill="#257179" />
      <rect x="143" y="65" width="2" height="7" fill="#ef7d57" />
      <rect x="145" y="65" width="2" height="7" fill="#ffcd75" />
      <rect x="147" y="64" width="2" height="8" fill="#ff9dbd" />
      <rect x="149" y="66" width="2" height="6" fill="#f4f4f4" />
      <rect x="151" y="64" width="2" height="8" fill="#94b0c2" />
      <rect x="153" y="65" width="2" height="7" fill="#b13e53" />
      <rect x="155" y="65" width="2" height="7" fill="#41a6f6" />
      <rect x="157" y="64" width="2" height="8" fill="#257179" />
      <rect x="0" y="80" width="160" height="24" fill="#5b5364" />
      <rect x="0" y="80" width="160" height="1" fill="#7a7084" />
      <rect x="14" y="49" width="7" height="31" fill="#7f8fa3" />
      <rect x="14" y="49" width="2" height="31" fill="#94b0c2" />
      <rect x="14" y="76" width="27" height="5" fill="#7f8fa3" />
      <rect x="15" y="81" width="1" height="13" fill="#f4f4f4" />
      <rect x="33" y="81" width="1" height="13" fill="#f4f4f4" />
      <rect x="139" y="49" width="7" height="31" fill="#7f8fa3" />
      <rect x="144" y="49" width="2" height="31" fill="#94b0c2" />
      <rect x="119" y="76" width="27" height="5" fill="#7f8fa3" />
      <rect x="144" y="81" width="1" height="13" fill="#f4f4f4" />
      <rect x="126" y="81" width="1" height="13" fill="#f4f4f4" />
      <rect x="21" y="55" width="13" height="18" fill="#38b764" />
      <rect x="22" y="71" width="20" height="6" fill="#29366f" />
      <rect x="38" y="76" width="4" height="15" fill="#29366f" />
      <rect x="38" y="90" width="7" height="2" fill="#f4f4f4" />
      <rect x="22" y="42" width="12" height="14" fill="#b13e53" />
      <rect x="23" y="43" width="10" height="11" fill="#e8b796" />
      <rect x="23" y="42" width="10" height="3" fill="#b13e53" />
      <rect x="28" y="47" width="1" height="2" fill="#1a1c2c" />
      <rect x="31" y="47" width="1" height="2" fill="#1a1c2c" />
      <rect x="28" y="51" width="4" height="1" fill="#1a1c2c" />
      <rect
        className={scenes.b22}
        x="28"
        y="51"
        width="4"
        height="2"
        fill="#1a1c2c"
      />
      <g className={scenes.b23}>
        <rect x="32" y="61" width="10" height="3" fill="#38b764" />
        <rect x="42" y="61" width="3" height="3" fill="#e8b796" />
      </g>
      <rect x="126" y="55" width="13" height="18" fill="#1a1c2c" />
      <rect x="118" y="71" width="20" height="6" fill="#29243f" />
      <rect x="118" y="76" width="4" height="15" fill="#29243f" />
      <rect x="115" y="90" width="7" height="2" fill="#f4f4f4" />
      <rect x="127" y="43" width="10" height="11" fill="#a5673f" />
      <rect x="127" y="42" width="10" height="3" fill="#1a1c2c" />
      <rect x="127" y="45" width="1" height="2" fill="#1a1c2c" />
      <rect x="136" y="45" width="1" height="2" fill="#1a1c2c" />
      <rect x="127" y="51" width="10" height="3" fill="#1a1c2c" />
      <rect x="127" y="49" width="1" height="2" fill="#1a1c2c" />
      <rect x="136" y="49" width="1" height="2" fill="#1a1c2c" />
      <rect x="128" y="47" width="1" height="2" fill="#1a1c2c" />
      <rect x="131" y="47" width="1" height="2" fill="#1a1c2c" />
      <rect x="129" y="51" width="4" height="1" fill="#f4f4f4" />
      <rect
        className={scenes.b24}
        x="129"
        y="51"
        width="4"
        height="2"
        fill="#1a1c2c"
      />
      <g className={scenes.b25}>
        <rect x="120" y="58" width="8" height="3" fill="#1a1c2c" />
        <rect x="118" y="52" width="3" height="8" fill="#1a1c2c" />
        <rect x="118" y="49" width="3" height="3" fill="#a5673f" />
      </g>
      <g className={scenes.b26}>
        <rect x="118" y="61" width="10" height="3" fill="#1a1c2c" />
        <rect x="115" y="61" width="3" height="3" fill="#a5673f" />
      </g>
      <rect x="46" y="64" width="68" height="3" fill="#f4f4f4" />
      <rect x="50" y="67" width="60" height="2" fill="#94b0c2" />
      <rect x="72" y="69" width="16" height="8" fill="#c8dbe6" />
      <rect x="84" y="69" width="4" height="8" fill="#94b0c2" />
      <rect x="71" y="77" width="18" height="5" fill="#c8dbe6" />
      <rect x="85" y="77" width="4" height="5" fill="#94b0c2" />
      <rect x="69" y="82" width="22" height="4" fill="#c8dbe6" />
      <rect x="87" y="82" width="4" height="4" fill="#94b0c2" />
      <rect x="66" y="86" width="28" height="4" fill="#c8dbe6" />
      <rect x="90" y="86" width="4" height="4" fill="#94b0c2" />
      <rect x="63" y="90" width="34" height="4" fill="#c8dbe6" />
      <rect x="93" y="90" width="4" height="4" fill="#94b0c2" />
      <rect x="105" y="57" width="4" height="7" fill="#94b0c2" />
      <rect x="105" y="57" width="1" height="7" fill="#f4f4f4" />
      <rect x="56" y="60" width="3" height="4" fill="#73eff7" />
      <rect x="94" y="63" width="8" height="1" fill="#1a1c2c" />
      <g className={scenes.b27}>
        <rect
          className={cn(scenes.wv, scenes.wv0)}
          x="61"
          y="41"
          width="2"
          height="4"
          fill="#ffcd75"
        />
        <rect
          className={cn(scenes.wv, scenes.wv1)}
          x="64"
          y="39"
          width="2"
          height="8"
          fill="#ffcd75"
        />
        <rect
          className={cn(scenes.wv, scenes.wv2)}
          x="67"
          y="37"
          width="2"
          height="13"
          fill="#ffcd75"
        />
        <rect
          className={cn(scenes.wv, scenes.wv3)}
          x="70"
          y="40"
          width="2"
          height="7"
          fill="#ffcd75"
        />
        <rect
          className={cn(scenes.wv, scenes.wv0)}
          x="73"
          y="35"
          width="2"
          height="16"
          fill="#ffcd75"
        />
        <rect
          className={cn(scenes.wv, scenes.wv1)}
          x="76"
          y="38"
          width="2"
          height="10"
          fill="#ffcd75"
        />
        <rect
          className={cn(scenes.wv, scenes.wv2)}
          x="79"
          y="34"
          width="2"
          height="18"
          fill="#ffcd75"
        />
        <rect
          className={cn(scenes.wv, scenes.wv3)}
          x="82"
          y="38"
          width="2"
          height="10"
          fill="#ffcd75"
        />
        <rect
          className={cn(scenes.wv, scenes.wv0)}
          x="85"
          y="35"
          width="2"
          height="16"
          fill="#ffcd75"
        />
        <rect
          className={cn(scenes.wv, scenes.wv1)}
          x="88"
          y="40"
          width="2"
          height="7"
          fill="#ffcd75"
        />
        <rect
          className={cn(scenes.wv, scenes.wv2)}
          x="91"
          y="37"
          width="2"
          height="13"
          fill="#ffcd75"
        />
        <rect
          className={cn(scenes.wv, scenes.wv3)}
          x="94"
          y="39"
          width="2"
          height="8"
          fill="#ffcd75"
        />
        <rect
          className={cn(scenes.wv, scenes.wv0)}
          x="97"
          y="41"
          width="2"
          height="4"
          fill="#ffcd75"
        />
      </g>
      <g className={scenes.b28}>
        <rect
          className={cn(scenes.wv, scenes.wv0)}
          x="61"
          y="41"
          width="2"
          height="4"
          fill="#73eff7"
        />
        <rect
          className={cn(scenes.wv, scenes.wv1)}
          x="64"
          y="39"
          width="2"
          height="8"
          fill="#73eff7"
        />
        <rect
          className={cn(scenes.wv, scenes.wv2)}
          x="67"
          y="37"
          width="2"
          height="13"
          fill="#73eff7"
        />
        <rect
          className={cn(scenes.wv, scenes.wv3)}
          x="70"
          y="40"
          width="2"
          height="7"
          fill="#73eff7"
        />
        <rect
          className={cn(scenes.wv, scenes.wv0)}
          x="73"
          y="35"
          width="2"
          height="16"
          fill="#73eff7"
        />
        <rect
          className={cn(scenes.wv, scenes.wv1)}
          x="76"
          y="38"
          width="2"
          height="10"
          fill="#73eff7"
        />
        <rect
          className={cn(scenes.wv, scenes.wv2)}
          x="79"
          y="34"
          width="2"
          height="18"
          fill="#73eff7"
        />
        <rect
          className={cn(scenes.wv, scenes.wv3)}
          x="82"
          y="38"
          width="2"
          height="10"
          fill="#73eff7"
        />
        <rect
          className={cn(scenes.wv, scenes.wv0)}
          x="85"
          y="35"
          width="2"
          height="16"
          fill="#73eff7"
        />
        <rect
          className={cn(scenes.wv, scenes.wv1)}
          x="88"
          y="40"
          width="2"
          height="7"
          fill="#73eff7"
        />
        <rect
          className={cn(scenes.wv, scenes.wv2)}
          x="91"
          y="37"
          width="2"
          height="13"
          fill="#73eff7"
        />
        <rect
          className={cn(scenes.wv, scenes.wv3)}
          x="94"
          y="39"
          width="2"
          height="8"
          fill="#73eff7"
        />
        <rect
          className={cn(scenes.wv, scenes.wv0)}
          x="97"
          y="41"
          width="2"
          height="4"
          fill="#73eff7"
        />
      </g>
      <g className={scenes.b29}>
        <rect x="31" y="84" width="28" height="13" fill="#f4f4f4" />
        <rect x="31" y="84" width="28" height="2" fill="#73eff7" />
        <text
          x="45"
          y="91.5"
          fontFamily="ui-monospace,Menlo,monospace"
          fontWeight="700"
          fontSize="5"
          textAnchor="middle"
          fill="#1a1c2c"
        >
          12:31
        </text>
        <rect x="35" y="93" width="20" height="1" fill="#94b0c2" />
        <rect x="35" y="95" width="13" height="1" fill="#94b0c2" />
      </g>
      <g className={scenes.b30}>
        <rect x="66" y="84" width="28" height="13" fill="#f4f4f4" />
        <rect x="66" y="84" width="28" height="2" fill="#73eff7" />
        <text
          x="80"
          y="91.5"
          fontFamily="ui-monospace,Menlo,monospace"
          fontWeight="700"
          fontSize="5"
          textAnchor="middle"
          fill="#1a1c2c"
        >
          41:05
        </text>
        <rect x="70" y="93" width="20" height="1" fill="#94b0c2" />
        <rect x="70" y="95" width="13" height="1" fill="#94b0c2" />
      </g>
      <g className={scenes.b31}>
        <rect x="101" y="84" width="28" height="13" fill="#f4f4f4" />
        <rect x="101" y="84" width="28" height="2" fill="#73eff7" />
        <text
          x="115"
          y="91.5"
          fontFamily="ui-monospace,Menlo,monospace"
          fontWeight="700"
          fontSize="5"
          textAnchor="middle"
          fill="#1a1c2c"
        >
          57:10
        </text>
        <rect x="105" y="93" width="20" height="1" fill="#94b0c2" />
        <rect x="105" y="95" width="13" height="1" fill="#94b0c2" />
      </g>
    </Scene>
  );
}

/** The team: five people each add a piece to one screen. */
function TeamScene() {
  return (
    <Scene
      viewBox="0 0 160 104"
      label="Five teammates each add one piece to a screen, and it starts to play"
    >
      <rect x="0" y="0" width="160" height="104" fill="#b13e53" />
      <rect
        className={styles.blk2}
        x="12"
        y="18"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="147"
        y="20"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="34"
        y="26"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="126"
        y="28"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk2}
        x="24"
        y="38"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <rect
        className={styles.blk}
        x="138"
        y="42"
        width="1"
        height="1"
        fill="#f4f4f4"
      />
      <text
        x="80"
        y="11"
        fontFamily="ui-monospace,Menlo,monospace"
        fontWeight="700"
        fontSize="6"
        textAnchor="middle"
        fill="#f4f4f4"
      >
        PUTTING THE PIECES TOGETHER
      </text>
      <rect x="0" y="92" width="160" height="2" fill="#ffcd75" />
      <rect x="0" y="94" width="160" height="10" fill="#5d275d" />
      <rect x="60" y="18" width="40" height="34" fill="#1a1c2c" />
      <rect x="62" y="20" width="36" height="30" fill="#333c57" />
      <g className={scenes.c32}>
        <rect x="62" y="35" width="12" height="15" fill="#41a6f6" />
        <rect x="62" y="35" width="12" height="1" fill="#f4f4f4" />
        <rect x="73" y="35" width="1" height="15" fill="#1a1c2c" />
        <rect x="62" y="49" width="12" height="1" fill="#1a1c2c" />
      </g>
      <g className={scenes.c36}>
        <rect x="74" y="35" width="12" height="15" fill="#a7f070" />
        <rect x="74" y="35" width="12" height="1" fill="#f4f4f4" />
        <rect x="85" y="35" width="1" height="15" fill="#1a1c2c" />
        <rect x="74" y="49" width="12" height="1" fill="#1a1c2c" />
      </g>
      <g className={scenes.c40}>
        <rect x="80" y="20" width="18" height="15" fill="#ffcd75" />
        <rect x="80" y="20" width="18" height="1" fill="#f4f4f4" />
        <rect x="97" y="20" width="1" height="15" fill="#1a1c2c" />
        <rect x="80" y="34" width="18" height="1" fill="#1a1c2c" />
      </g>
      <g className={scenes.c44}>
        <rect x="86" y="35" width="12" height="15" fill="#ef7d57" />
        <rect x="86" y="35" width="12" height="1" fill="#f4f4f4" />
        <rect x="97" y="35" width="1" height="15" fill="#1a1c2c" />
        <rect x="86" y="49" width="12" height="1" fill="#1a1c2c" />
      </g>
      <g className={scenes.c48}>
        <rect x="62" y="20" width="18" height="15" fill="#ff9dbd" />
        <rect x="62" y="20" width="18" height="1" fill="#f4f4f4" />
        <rect x="79" y="20" width="1" height="15" fill="#1a1c2c" />
        <rect x="62" y="34" width="18" height="1" fill="#1a1c2c" />
      </g>
      <g className={scenes.c52}></g>
      <g className={scenes.c53}>
        <rect x="74" y="27" width="2" height="16" fill="#f4f4f4" />
        <rect x="76" y="28" width="2" height="14" fill="#f4f4f4" />
        <rect x="78" y="29" width="2" height="12" fill="#f4f4f4" />
        <rect x="80" y="30" width="2" height="10" fill="#f4f4f4" />
        <rect x="82" y="31" width="2" height="8" fill="#f4f4f4" />
        <rect x="84" y="32" width="2" height="6" fill="#f4f4f4" />
        <rect x="86" y="33" width="2" height="4" fill="#f4f4f4" />
        <rect x="88" y="34" width="2" height="2" fill="#f4f4f4" />
      </g>
      <rect
        className={scenes.c54}
        x="58"
        y="18"
        width="2"
        height="2"
        fill="#ffcd75"
      />
      <rect
        className={scenes.c55}
        x="101"
        y="18"
        width="2"
        height="2"
        fill="#a7f070"
      />
      <rect
        className={scenes.c56}
        x="57"
        y="34"
        width="2"
        height="2"
        fill="#73eff7"
      />
      <rect
        className={scenes.c57}
        x="102"
        y="34"
        width="2"
        height="2"
        fill="#ff9dbd"
      />
      <g className={scenes.c35}>
        <rect x="13" y="82" width="4" height="10" fill="#1a1c2c" />
        <rect x="20" y="82" width="4" height="10" fill="#1a1c2c" />
        <rect x="12" y="90" width="5" height="2" fill="#f4f4f4" />
        <rect x="20" y="90" width="5" height="2" fill="#f4f4f4" />
        <rect x="12" y="70" width="13" height="13" fill="#257179" />
        <g className={scenes.c33}>
          <rect x="10" y="57" width="3" height="14" fill="#257179" />
          <rect x="10" y="54" width="3" height="3" fill="#e8b796" />
          <rect x="24" y="57" width="3" height="14" fill="#257179" />
          <rect x="24" y="54" width="3" height="3" fill="#e8b796" />
        </g>
        <g className={scenes.c34}>
          <rect x="10" y="71" width="3" height="10" fill="#257179" />
          <rect x="10" y="81" width="3" height="2" fill="#e8b796" />
          <rect x="24" y="71" width="3" height="10" fill="#257179" />
          <rect x="24" y="81" width="3" height="2" fill="#e8b796" />
        </g>
        <rect x="12" y="58" width="12" height="14" fill="#ef7d57" />
        <rect x="13" y="59" width="10" height="11" fill="#e8b796" />
        <rect x="13" y="58" width="10" height="3" fill="#ef7d57" />
        <rect x="15" y="63" width="1" height="2" fill="#1a1c2c" />
        <rect x="20" y="63" width="1" height="2" fill="#1a1c2c" />
        <rect x="16" y="67" width="4" height="1" fill="#f4f4f4" />
      </g>
      <g className={scenes.c39}>
        <rect x="43" y="82" width="4" height="10" fill="#1a1c2c" />
        <rect x="50" y="82" width="4" height="10" fill="#1a1c2c" />
        <rect x="42" y="90" width="5" height="2" fill="#f4f4f4" />
        <rect x="50" y="90" width="5" height="2" fill="#f4f4f4" />
        <rect x="42" y="70" width="13" height="13" fill="#ffcd75" />
        <g className={scenes.c37}>
          <rect x="40" y="57" width="3" height="14" fill="#ffcd75" />
          <rect x="40" y="54" width="3" height="3" fill="#6b3f26" />
          <rect x="54" y="57" width="3" height="14" fill="#ffcd75" />
          <rect x="54" y="54" width="3" height="3" fill="#6b3f26" />
        </g>
        <g className={scenes.c38}>
          <rect x="40" y="71" width="3" height="10" fill="#ffcd75" />
          <rect x="40" y="81" width="3" height="2" fill="#6b3f26" />
          <rect x="54" y="71" width="3" height="10" fill="#ffcd75" />
          <rect x="54" y="81" width="3" height="2" fill="#6b3f26" />
        </g>
        <rect x="41" y="55" width="14" height="9" fill="#1a1c2c" />
        <rect x="43" y="59" width="10" height="11" fill="#6b3f26" />
        <rect x="43" y="58" width="10" height="3" fill="#1a1c2c" />
        <rect x="45" y="63" width="1" height="2" fill="#1a1c2c" />
        <rect x="50" y="63" width="1" height="2" fill="#1a1c2c" />
        <rect x="46" y="67" width="4" height="1" fill="#f4f4f4" />
      </g>
      <g className={scenes.c43}>
        <rect x="75" y="82" width="4" height="10" fill="#1a1c2c" />
        <rect x="82" y="82" width="4" height="10" fill="#1a1c2c" />
        <rect x="74" y="90" width="5" height="2" fill="#f4f4f4" />
        <rect x="82" y="90" width="5" height="2" fill="#f4f4f4" />
        <rect x="74" y="70" width="13" height="13" fill="#29366f" />
        <rect x="78" y="70" width="5" height="2" fill="#41a6f6" />
        <rect x="80" y="72" width="1" height="3" fill="#41a6f6" />
        <g className={scenes.c41}>
          <rect x="72" y="57" width="3" height="14" fill="#29366f" />
          <rect x="72" y="54" width="3" height="3" fill="#7d4a2d" />
          <rect x="86" y="57" width="3" height="14" fill="#29366f" />
          <rect x="86" y="54" width="3" height="3" fill="#7d4a2d" />
        </g>
        <g className={scenes.c42}>
          <rect x="72" y="71" width="3" height="10" fill="#29366f" />
          <rect x="72" y="81" width="3" height="2" fill="#7d4a2d" />
          <rect x="86" y="71" width="3" height="10" fill="#29366f" />
          <rect x="86" y="81" width="3" height="2" fill="#7d4a2d" />
        </g>
        <rect x="75" y="59" width="10" height="11" fill="#7d4a2d" />
        <rect x="75" y="58" width="10" height="3" fill="#1a1c2c" />
        <rect x="75" y="61" width="1" height="2" fill="#1a1c2c" />
        <rect x="84" y="61" width="1" height="2" fill="#1a1c2c" />
        <rect x="75" y="67" width="10" height="3" fill="#1a1c2c" />
        <rect x="75" y="65" width="1" height="2" fill="#1a1c2c" />
        <rect x="84" y="65" width="1" height="2" fill="#1a1c2c" />
        <rect x="77" y="63" width="1" height="2" fill="#1a1c2c" />
        <rect x="82" y="63" width="1" height="2" fill="#1a1c2c" />
        <rect x="78" y="67" width="4" height="1" fill="#f4f4f4" />
      </g>
      <g className={scenes.c47}>
        <rect x="107" y="82" width="4" height="10" fill="#1a1c2c" />
        <rect x="114" y="82" width="4" height="10" fill="#1a1c2c" />
        <rect x="106" y="90" width="5" height="2" fill="#f4f4f4" />
        <rect x="114" y="90" width="5" height="2" fill="#f4f4f4" />
        <rect x="106" y="70" width="13" height="13" fill="#41a6f6" />
        <g className={scenes.c45}>
          <rect x="104" y="57" width="3" height="14" fill="#41a6f6" />
          <rect x="104" y="54" width="3" height="3" fill="#f0c8a0" />
          <rect x="118" y="57" width="3" height="14" fill="#41a6f6" />
          <rect x="118" y="54" width="3" height="3" fill="#f0c8a0" />
        </g>
        <g className={scenes.c46}>
          <rect x="104" y="71" width="3" height="10" fill="#41a6f6" />
          <rect x="104" y="81" width="3" height="2" fill="#f0c8a0" />
          <rect x="118" y="71" width="3" height="10" fill="#41a6f6" />
          <rect x="118" y="81" width="3" height="2" fill="#f0c8a0" />
        </g>
        <rect x="107" y="59" width="10" height="11" fill="#f0c8a0" />
        <rect x="110" y="54" width="4" height="3" fill="#1a1c2c" />
        <rect x="107" y="57" width="10" height="4" fill="#1a1c2c" />
        <rect x="107" y="61" width="1" height="3" fill="#1a1c2c" />
        <rect x="116" y="61" width="1" height="3" fill="#1a1c2c" />
        <rect x="109" y="63" width="1" height="2" fill="#1a1c2c" />
        <rect x="114" y="63" width="1" height="2" fill="#1a1c2c" />
        <rect x="110" y="67" width="4" height="1" fill="#f4f4f4" />
      </g>
      <g className={scenes.c51}>
        <rect x="137" y="82" width="4" height="10" fill="#1a1c2c" />
        <rect x="144" y="82" width="4" height="10" fill="#1a1c2c" />
        <rect x="136" y="90" width="5" height="2" fill="#f4f4f4" />
        <rect x="144" y="90" width="5" height="2" fill="#f4f4f4" />
        <rect x="136" y="70" width="13" height="13" fill="#a7f070" />
        <g className={scenes.c49}>
          <rect x="134" y="57" width="3" height="14" fill="#a7f070" />
          <rect x="134" y="54" width="3" height="3" fill="#c68a5e" />
          <rect x="148" y="57" width="3" height="14" fill="#a7f070" />
          <rect x="148" y="54" width="3" height="3" fill="#c68a5e" />
        </g>
        <g className={scenes.c50}>
          <rect x="134" y="71" width="3" height="10" fill="#a7f070" />
          <rect x="134" y="81" width="3" height="2" fill="#c68a5e" />
          <rect x="148" y="71" width="3" height="10" fill="#a7f070" />
          <rect x="148" y="81" width="3" height="2" fill="#c68a5e" />
        </g>
        <rect x="137" y="59" width="10" height="11" fill="#c68a5e" />
        <rect x="137" y="57" width="10" height="4" fill="#333c57" />
        <rect x="146" y="60" width="4" height="1" fill="#333c57" />
        <rect x="139" y="63" width="1" height="2" fill="#1a1c2c" />
        <rect x="144" y="63" width="1" height="2" fill="#1a1c2c" />
        <rect x="140" y="67" width="4" height="1" fill="#f4f4f4" />
      </g>
    </Scene>
  );
}

const sets = {
  flightstory: [FounderScene, InterviewScene, TeamScene],
} as const;

/**
 * One of a project's scenes by position, or nothing past the last.
 *
 * @param set - Which project's scenes.
 * @param index - Panel position; 0 is the wide one.
 */
export function ProjectScene({
  set,
  index,
}: {
  set: ProjectScenes;
  index: number;
}) {
  const Scene = sets[set]?.[index];
  return Scene ? <Scene /> : null;
}

/** How many scenes a project's set has. */
export function sceneCount(set: ProjectScenes) {
  return sets[set]?.length ?? 0;
}
