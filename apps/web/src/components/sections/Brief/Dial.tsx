'use client';

import { forwardRef, type Ref } from 'react';

import { cn } from '@/lib/cn';

import styles from './StevensNotes.module.scss';
import { TOPICS } from './notes';

/** The dial's center and radii, in its 560-unit view box. */
const C = 280;
const OUTER = 230;
const INNER = 144;
const LABEL = 180;

/** Degrees per topic segment. */
export const STEP = 360 / TOPICS.length;

/** A point `r` out from the center at `deg` clockwise from the top. */
function at(r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`;
}

const half = STEP / 2;
const segment =
  `M${at(OUTER, -half)}A${OUTER} ${OUTER} 0 0 1 ${at(OUTER, half)}` +
  `L${at(INNER, half)}A${INNER} ${INNER} 0 0 0 ${at(INNER, -half)}Z`;
const labelPath = `M${at(LABEL, -half)}A${LABEL} ${LABEL} 0 0 1 ${at(LABEL, half)}`;

interface DialProps {
  /** The topic shown at the pointer, lit. */
  active: number;
  /** Big number in the middle. */
  count: number;
  /** Line under the number. */
  caption: string;
  onPick: (topic: number) => void;
  /** The number's element, so the demo can count through notes per frame. */
  countRef?: Ref<SVGTextElement>;
}

/**
 * The topic dial (design: #dial): a ring of topics around a count, with a
 * pointer at the top. The rotating group is the ref, so the demo can spin
 * it and ease a topic to the pointer without re-rendering.
 */
export const Dial = forwardRef<SVGGElement, DialProps>(function Dial(
  { active, count, caption, onPick, countRef },
  ring
) {
  return (
    <svg
      viewBox="0 0 560 560"
      role="group"
      aria-label="Topics to ask about"
      className={styles.dial}
    >
      <defs>
        <radialGradient
          id="sn-dial"
          gradientUnits="userSpaceOnUse"
          cx={C}
          cy={C}
          r={232}
        >
          <stop offset={0.6} stopColor="#1d1d1d" />
          <stop offset={0.68} stopColor="#343434" />
          <stop offset={0.9} stopColor="#2a2a2a" />
          <stop offset={1} stopColor="#565656" />
        </radialGradient>
        <path id="sn-label" d={labelPath} />
      </defs>
      <circle className={styles.arc} cx={C} cy={C} r={276} />
      {Array.from({ length: 60 }, (_, i) => (
        <path
          key={i}
          d={`M${at(i % 5 ? 250 : 244, i * 6)}L${at(258, i * 6)}`}
          stroke={i % 5 ? '#4d4d4d' : '#8a8a8a'}
          strokeWidth={2}
        />
      ))}
      <g ref={ring}>
        {TOPICS.map((topic, i) => (
          <g
            key={topic.label}
            role="button"
            tabIndex={0}
            aria-label={`Ask: ${topic.question}`}
            transform={`rotate(${i * STEP} ${C} ${C})`}
            className={styles.segment}
            data-on={i === active || undefined}
            onClick={() => onPick(i)}
            onKeyDown={(event) => {
              if (event.key !== 'Enter' && event.key !== ' ') return;
              event.preventDefault();
              onPick(i);
            }}
          >
            <path d={segment} fill="url(#sn-dial)" />
            <text
              textAnchor="middle"
              className="text-[21px] font-semibold tracking-[0.2em]"
            >
              <textPath href="#sn-label" startOffset="50%">
                {topic.label.toUpperCase()}
              </textPath>
            </text>
          </g>
        ))}
      </g>
      <path d="M280 62l-11-24h22z" fill="#ff5a47" />
      <text
        ref={countRef}
        className={cn(styles.count, 'font-poster text-[120px]')}
        x={C}
        y={312}
        textAnchor="middle"
      >
        {count}
      </text>
      <text
        className={cn(styles.caption, 'text-lg font-medium')}
        x={C}
        y={350}
        textAnchor="middle"
      >
        {caption}
      </text>
    </svg>
  );
});
