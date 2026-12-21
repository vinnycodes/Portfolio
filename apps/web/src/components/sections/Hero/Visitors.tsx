'use client';

import {
  type CSSProperties,
  type FocusEvent,
  type MouseEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import { cn } from '@/lib/cn';
import type { Visitor, VisitorSource } from '@/types/content';

import styles from './Visitors.module.scss';
import { VisitorAvatar } from './VisitorAvatar';

/** Below the compact breakpoint (520px) the row shows fewer avatars. */
const COMPACT_QUERY = '(max-width: 32.49rem)';
/** Avatars shown closed and open, wide and compact (design: c0, c1). */
const CAPS = {
  wide: { closed: 5, open: 14 },
  compact: { closed: 4, open: 8 },
};
/** How long the wave-in runs before the row accepts another toggle, ms. */
const WAVE_IN = 900;

const brands: Record<VisitorSource, string> = {
  chatgpt: 'ChatGPT',
  claude: 'Claude',
  facebook: 'Facebook',
  google: 'Google',
  grok: 'Grok',
  hn: 'Hacker News',
  linkedin: 'LinkedIn',
  meta: 'Meta AI',
  slack: 'Slack',
  x: 'X',
};

const countries = new Intl.DisplayNames(['en'], { type: 'region' });

/**
 * Flag emoji for an ISO country code: each letter maps to its Unicode
 * regional indicator symbol (A = U+1F1E6), and a pair renders as a flag.
 */
function flag(countryCode: string) {
  return String.fromCodePoint(
    ...[...countryCode.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65)
  );
}

/** Card heading and sentence for one viewer (design: vrow, .vcard). */
function describe(visitor: Visitor) {
  const { countryCode, source, kind, isCurrent, isExample } = visitor;
  const place = countryCode
    ? `${countries.of(countryCode) ?? countryCode} ${flag(countryCode)}`
    : 'somewhere';
  const brand = source ? brands[source] : undefined;
  const text =
    kind === 'bot'
      ? `${brand ?? 'Unknown'} bot visiting from ${place}`
      : `Anonymous person${isCurrent ? ' (you)' : ''}${brand ? ` from ${brand}` : ''} visiting from ${place}`;
  const who = isCurrent ? 'You' : kind === 'bot' ? 'Bot' : 'Person';
  return {
    heading: `${isExample ? 'Example visitor, not real traffic · ' : ''}${who}`,
    text,
  };
}

function subscribeCompact(onChange: () => void) {
  const query = window.matchMedia(COMPACT_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/**
 * Live viewers row in the hero (design: .vis, .vt, .vst, .vav, .vcard):
 * a pulsing dot, the count of real viewers, and overlapping avatars with
 * a "+N" chip for the rest. Clicking the row (or the dot, by keyboard)
 * opens it to show more avatars, which wave in one after another while
 * the first few bob; closing waves them back out. Hovering or focusing an
 * avatar shows who is visiting (person or bot, from where, via which
 * service). Sample viewers pad a quiet row, drawn with a dashed ring and
 * labelled as not real traffic.
 *
 * Data is coarse by design (country only), so live viewers can be shown
 * without identifying anyone.
 *
 * @see components/sections/Hero/VisitorAvatar.tsx — the avatar drawings
 * @see data/visitors.ts — where the viewers come from
 */
export function Visitors({ visitors }: { visitors: readonly Visitor[] }) {
  const compact = useSyncExternalStore(
    subscribeCompact,
    () => window.matchMedia(COMPACT_QUERY).matches,
    () => false
  );
  const [open, setOpen] = useState(false);
  /** `in` / `out` while avatars wave; picks each avatar's keyframes. */
  const [wave, setWave] = useState<'in' | 'out' | null>(null);
  /**
   * Bumped on every toggle and used in the avatar keys, so avatars remount
   * and their wave keyframes replay even when the class name is unchanged.
   */
  const [generation, setGeneration] = useState(0);
  /**
   * The avatar the card describes and its left offset in px. Kept after
   * the card hides (`on: false`) so the text doesn't vanish mid-fade.
   */
  const [card, setCard] = useState<{
    index: number;
    left: number;
    on: boolean;
  } | null>(null);
  /** True while a wave runs; toggles are ignored until it settles. */
  const busy = useRef(false);
  /** Pending end-of-wave update; cleared on unmount. */
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (visitors.length === 0) return null;

  const caps = compact ? CAPS.compact : CAPS.wide;
  const shown = visitors.slice(0, open ? caps.open : caps.closed);
  const more = visitors.length - shown.length;
  const canToggle = visitors.length > caps.closed;
  const isOpen = open && wave !== 'out';
  const label = canToggle
    ? isOpen
      ? 'Show fewer viewers'
      : 'Show more viewers'
    : 'Live viewers';
  const live = visitors.filter((visitor) => !visitor.isExample).length;

  function toggle() {
    if (!canToggle || busy.current) return;
    busy.current = true;
    setCard(null);
    setGeneration((n) => n + 1);
    if (!open) {
      setOpen(true);
      setWave('in');
      timer.current = window.setTimeout(() => {
        busy.current = false;
      }, WAVE_IN);
      return;
    }
    setWave('out');
    timer.current = window.setTimeout(
      () => {
        setOpen(false);
        setWave(null);
        busy.current = false;
      },
      Math.max(500, (shown.length - caps.closed) * 45 + 420)
    );
  }

  /** Shows the card over the avatar that was hovered or focused. */
  function show(index: number) {
    return (event: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>) =>
      setCard({
        index,
        left: Math.max(0, event.currentTarget.offsetLeft - 20),
        on: true,
      });
  }

  function hide() {
    setCard((current) => current && { ...current, on: false });
  }

  /**
   * Wave class and delay for the avatar at `index` (design: wv-in, wv,
   * wv-out). Avatars past the closed cap wave in or out; the first few
   * bob in place.
   */
  function waveOf(index: number): [string | undefined, string | undefined] {
    const extra = index >= caps.closed;
    if (wave === 'in')
      return extra
        ? [styles.waveIn, `${(index - caps.closed + 1) * 55}ms`]
        : [styles.wave, `${index * 35}ms`];
    if (wave === 'out')
      return extra
        ? [styles.waveOut, `${(shown.length - 1 - index) * 45}ms`]
        : [styles.wave, `${index * 35}ms`];
    return [undefined, undefined];
  }

  const active = card ? describe(visitors[card.index]) : null;

  return (
    // The whole row toggles, as in the design. The dot button is the
    // keyboard and screen reader control; its click bubbles up to here.
    <div
      className={styles.visitors}
      onClick={(event) => {
        if (!(event.target as HTMLElement).closest('[data-visitor-card]'))
          toggle();
      }}
    >
      <button
        type="button"
        className={styles.toggle}
        aria-label={label}
        title={label}
        aria-expanded={canToggle ? isOpen : undefined}
      >
        <i className={styles.pulse} aria-hidden="true" />
      </button>
      <b className="font-semibold text-text">
        {live}
        <span className="sr-only"> live viewers</span>
      </b>
      <ul className={styles.stack}>
        {shown.map((visitor, index) => {
          const { text } = describe(visitor);
          const [waveClass, delay] = waveOf(index);
          return (
            <li key={`${visitor.id}-${generation}`} className="flex">
              <span
                role="img"
                tabIndex={0}
                aria-label={
                  visitor.isExample
                    ? `${text} (example visitor, not real traffic)`
                    : text
                }
                className={cn(
                  styles.avatar,
                  visitor.isExample && styles.example,
                  visitor.isCurrent && styles.me,
                  waveClass
                )}
                style={delay ? ({ '--d': delay } as CSSProperties) : undefined}
                onMouseEnter={show(index)}
                onFocus={show(index)}
                onMouseLeave={hide}
                onBlur={hide}
              >
                <VisitorAvatar {...visitor} />
              </span>
            </li>
          );
        })}
        {more > 0 ? (
          <li className="flex">
            <span
              className={cn(
                'font-sans text-[0.6875rem] font-semibold',
                styles.avatar,
                wave === 'out' && 'opacity-0'
              )}
            >
              +{more}
              <span className="sr-only"> more viewers</span>
            </span>
          </li>
        ) : null}
      </ul>
      {/* One shared card; each avatar's own label is what's announced. */}
      <span
        data-visitor-card
        className={cn(styles.card, card?.on && styles.cardOn)}
        style={{ left: card?.left ?? 0 }}
        aria-hidden="true"
      >
        <small className="mb-1.5 block text-caption text-text-muted">
          {active?.heading}
        </small>
        <span className="block text-body leading-[1.3]">{active?.text}</span>
      </span>
    </div>
  );
}
