import { ImageResponse } from 'next/og';
import { OG_SIZE, ogFonts } from '@/lib/og';

/** Built once; it doesn't depend on any content. */
export const dynamic = 'force-static';

/** The demo's own colors (StevensNotes.module.scss). */
const INK = '#141414';
const RED = '#ff5a47';
const GREY = '#a6a6a6';
const LINE = '#333';

/**
 * The link card image (/og/stevensnotes) for /stevensnotes, named in its
 * metadata as `STEVENS_NOTES_CARD` (lib/og.ts), drawn like the demo itself: its dark
 * screen, Anton headings and the dial. Inline styles only (see lib/og.ts).
 */
export async function GET() {
  const fonts = await ogFonts();
  const anton = { fontFamily: 'Anton', fontWeight: 400 } as const;

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        position: 'relative',
        padding: '56px 64px',
        background: INK,
        color: '#fff',
        fontFamily: 'Inter Tight',
        fontWeight: 500,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 26,
        }}
      >
        <div style={{ ...anton, letterSpacing: 1 }}>STEVENSNOTES</div>
        <div style={{ color: GREY }}>Concept by Vinny</div>
      </div>

      <div
        style={{
          ...anton,
          display: 'flex',
          flexDirection: 'column',
          marginTop: 70,
          fontSize: 112,
          lineHeight: 1,
        }}
      >
        <div>WHAT ARE YOU</div>
        <div>STUCK ON?</div>
      </div>

      <div
        style={{
          marginTop: 30,
          maxWidth: 640,
          fontSize: 28,
          lineHeight: 1.35,
          color: GREY,
        }}
      >
        Ask a question and get an answer from the notes, with the episode and
        minute behind each line.
      </div>

      {/* The dial, at rest on one answer. */}
      <div
        style={{
          position: 'absolute',
          right: 72,
          top: 150,
          width: 330,
          height: 330,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 330,
          border: `34px solid ${LINE}`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            // A turned square: the renderer can't draw CSS triangles.
            top: -62,
            left: 122,
            width: 18,
            height: 18,
            background: RED,
            transform: 'rotate(45deg)',
          }}
        />
        <div
          style={{
            ...anton,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            fontSize: 120,
            lineHeight: 1,
          }}
        >
          2
          <div
            style={{
              fontFamily: 'Inter Tight',
              fontWeight: 500,
              fontSize: 20,
              color: GREY,
              marginTop: 6,
            }}
          >
            sources
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 64,
          bottom: 48,
          fontSize: 22,
          color: GREY,
        }}
      >
        A concept for FlightStory’s Monday brief · sample notes, not Steven’s
        words
      </div>
    </div>,
    { ...OG_SIZE, fonts }
  );
}
