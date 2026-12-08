import { contrastRatio } from '@/lib/contrast';

export interface ContrastPair {
  background: string;
  foreground: string;
  label: string;
  note: string;
}

export function ContrastSpecimen({
  pairs,
}: {
  pairs: readonly ContrastPair[];
}) {
  return (
    <div className="contrast-specimen">
      {pairs.map((pair) => {
        const ratio = contrastRatio(pair.foreground, pair.background);
        const passes = ratio >= 4.5;

        return (
          <article className="contrast-specimen__row" key={pair.label}>
            <div
              className="contrast-specimen__swatches"
              role="img"
              aria-label={`Foreground ${pair.foreground}; background ${pair.background}`}
            >
              <span style={{ background: pair.background }} />
              <span style={{ background: pair.foreground }} />
            </div>
            <div>
              <h3>{pair.label}</h3>
              <p>{pair.note}</p>
            </div>
            <strong
              className={
                passes
                  ? 'contrast-specimen__result contrast-specimen__result--pass'
                  : 'contrast-specimen__result contrast-specimen__result--fail'
              }
            >
              {ratio.toFixed(2)}:1 · {passes ? 'Pass' : 'Fail'}
            </strong>
          </article>
        );
      })}
    </div>
  );
}
