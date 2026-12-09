import {
  Children,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from 'react';

type Tag = 'h1' | 'h2' | 'h3' | 'p' | 'span';

interface RevealTextProps extends Omit<ComponentProps<'h2'>, 'ref'> {
  as?: Tag;
  /** Delay before the first word, in steps (design: base). */
  base?: number;
  /** Steps between words (design: step). */
  step?: number;
  /** Text, optionally mixed with inline elements such as `WordSwap`. */
  children?: ReactNode;
}

/**
 * One masked word. The outer span clips (`overflow-hidden`); the inner
 * `[data-reveal-word]` span starts below it and rises into view.
 *
 * @param step - Delay in steps, written to `--reveal-i` on the server;
 *   styles/_reveal.scss turns it into time.
 */
function Word({ step, children }: { step: number; children: ReactNode }) {
  return (
    <span className="mb-[-0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
      <span
        data-reveal-word
        className="inline-block"
        style={{ '--reveal-i': step } as CSSProperties}
      >
        {children}
      </span>
    </span>
  );
}

/**
 * Text that rises in word by word from behind a mask (design: #faq .sw/.si).
 * Renders on the server fully readable. Screen readers get each string
 * once from a visually hidden copy; the word spans are aria-hidden. Inline
 * elements (e.g. a `WordSwap` button) stay in the accessible tree and
 * reveal as one word. A `Reveal` ancestor plays the animation.
 *
 * @param base - Steps before the first word.
 * @param step - Steps between words.
 * @see components/ui/Reveal — plays the animation
 * @see styles/_reveal.scss — the word transition
 */
export function RevealText({
  as = 'span',
  base = 0,
  step = 1,
  children,
  ...props
}: RevealTextProps) {
  // One type for every allowed element; they share the props used here.
  const Element = as as 'h2';
  let words = 0;
  /**
   * Delay of the next word, in steps, counted in reading order across all
   * children (strings and inline elements alike). Rounded so float error
   * (e.g. 3.5999999) doesn't end up in the markup.
   */
  const next = () => Math.round((base + words++ * step) * 100) / 100;

  return (
    <Element {...props}>
      {Children.toArray(children).map((child, index) => {
        if (typeof child !== 'string' && typeof child !== 'number') {
          return (
            <Word key={index} step={next()}>
              {child}
            </Word>
          );
        }
        const text = String(child);
        /*
         * Screen readers get the string once, whole, from the `sr-only`
         * copy (Tailwind: visually hidden, still announced). The word spans
         * are `aria-hidden`, otherwise they could be read as fragments.
         *
         * `split(/(\s+)/)` splits on runs of whitespace; the capturing group
         * keeps the separators, so 'a  b' gives ['a', '  ', 'b']. Words become
         * masked `Word`s and the whitespace goes back in as plain text
         * between them, so the line still wraps normally (a space inside an
         * inline-block word would not break the line).
         */
        return (
          <span key={index}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
              {text.split(/(\s+)/).map((part, i) =>
                part.trim() ? (
                  <Word key={i} step={next()}>
                    {part}
                  </Word>
                ) : (
                  part
                )
              )}
            </span>
          </span>
        );
      })}
    </Element>
  );
}
