import { StevensNotes } from './StevensNotes';

/**
 * StevensNotes on a page of its own, live and filling the screen: what the
 * Ship step's expand button opens, over the page like a case study, or at
 * its own address. A strip above it keeps the brief's footnote (it's a
 * concept with sample notes) and leaves room for the Close button.
 *
 * @param as - The name's heading level: `h1` on its own page.
 * @see components/sections/Brief/MondayBrief.tsx for the button.
 * @see app/stevensnotes/page.tsx for its own page.
 */
export function StevensNotesPage({
  footnote,
  as: Heading = 'h2',
}: {
  footnote: string;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className="flex h-svh flex-col">
      <div className="flex min-h-18 items-center py-3 pr-48 pl-5.5 max-compact:pr-40">
        <Heading className="sr-only">StevensNotes</Heading>
        <p className="max-w-[60ch] text-caption text-text-muted">{footnote}</p>
      </div>
      <div className="min-h-0 flex-1">
        <StevensNotes mode="live" hidden={false} />
      </div>
    </div>
  );
}
