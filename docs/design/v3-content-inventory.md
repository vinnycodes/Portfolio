# Portfolio v3 Content and Asset Inventory

## Status key

- **Verified:** approved for production use.
- **Mock:** useful for development but not an approved public claim.
- **Blocked:** cannot ship until ownership, accuracy, or intent is confirmed.

## Content inventory

| Area              | Candidate content                                      | Status  | Required review                                             |
| ----------------- | ------------------------------------------------------ | ------- | ----------------------------------------------------------- |
| Identity          | Vinny Nyamu, Los Angeles, open to work                 | Mock    | Confirm preferred public location and availability language |
| Hero              | Role rotation and “art of building” statement          | Mock    | Approve positioning and remove unsupported role labels      |
| Meltwater         | Global marketing implementation case study             | Mock    | Add dates, scope, constraints, contribution, and outcomes   |
| Portfolio project | Personal-site case study                               | Mock    | Confirm public name, story, and screenshots                 |
| Third project     | Placeholder project                                    | Blocked | Replace completely                                          |
| Side experiments  | P2P and retrieval experiments                          | Mock    | Confirm status, descriptions, and public links              |
| Architecture      | Scheduled jobs, webhooks, monorepo, Vercel, and Linear | Mock    | Keep only infrastructure that actually exists               |
| About             | Personal story and work preferences                    | Mock    | Rewrite and approve voice                                   |
| Experience        | Meltwater and placeholder employers/roles              | Blocked | Replace placeholders with verified chronology               |
| Awards            | Placeholder recognition and certification              | Blocked | Replace or remove                                           |
| Reading           | Three candidate books                                  | Mock    | Confirm titles and notes                                    |
| Inspiration       | Candidate external links                               | Mock    | Validate URLs and permission for any associated media       |
| FAQ               | Work, interests, availability, and contact answers     | Mock    | Approve every answer before publishing                      |
| Contact           | Email and social profiles                              | Mock    | Validate current links and preferred channels               |

## Candidate assets

All candidate images currently live only in the ignored `vinnycodes/` study.
They must not move into `apps/web/public` until ownership is confirmed.

| File            | Dimensions | SHA-256                                                            | Status  | Intended use              |
| --------------- | ---------- | ------------------------------------------------------------------ | ------- | ------------------------- |
| `a50e2a28.jpg`  | 1280 × 800 | `49b4d4262a7d0f290c9eebf8ce3b4aa5dece719ed77b02dcf020ec4892ca5831` | Blocked | Placeholder project media |
| `cc87f14e.jpg`  | 1280 × 800 | `62fe19cab759437d074f8c3bc56ed86a8452f47a9ed48d74f470e2752b5d658b` | Blocked | Portfolio screenshots     |
| `d3f9b81d.webp` | 900 × 900  | `4f8d09967180326c37018898a1197379679ff71d25ff1557a6a34beeb24820c5` | Blocked | Profile portrait          |

## External references

| Reference              | Purpose                                | Usage rule                                                                          |
| ---------------------- | -------------------------------------- | ----------------------------------------------------------------------------------- |
| `nevflynn.com`         | Broad visual inspiration               | Do not copy assets or implementation                                                |
| Codrops card expansion | Interaction and choreography reference | Build an original typed implementation; verify license before copying source        |
| Codrops text reveal    | Interaction reference                  | MIT source is available, but retain required notice if substantive source is reused |

## Launch content gate

Before production:

1. Replace or remove every **Blocked** content item.
2. Approve every **Mock** claim, link, date, and label.
3. Confirm ownership and usage rights for every image.
4. Write meaningful alternative text for informative images.
5. Ensure Prismic preview content cannot appear in public builds.
