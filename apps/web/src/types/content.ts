export type ContentStatus = 'mock' | 'verified';

export interface ReviewableContent {
  status: ContentStatus;
  reviewNote?: string;
}

export interface LinkContent {
  label: string;
  href: string;
  external?: boolean;
}

export interface ImageContent {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface NavigationItem extends LinkContent {
  id: 'home' | 'brief' | 'work' | 'role' | 'play' | 'about' | 'contact';
  shortcut?: string;
  /**
   * Leave it out of the header nav below the wide breakpoint, where the
   * whole row doesn't fit. Its shortcut key still works.
   */
  wideOnly?: boolean;
}

export interface BrandContent {
  /** Plain part of the wordmark, e.g. "Vinny". */
  prefix: string;
  /** Gradient-highlighted part, e.g. "Builds". */
  accent: string;
  /** Muted words after the cursor, e.g. "for FlightStory"; wide screens only. */
  suffix?: string;
  /** Decorative emoji before the wordmark (hidden from assistive tech). */
  emoji: string;
}

export type SocialPlatform = 'linkedin' | 'github';

export interface SocialLink extends LinkContent {
  platform: SocialPlatform;
}

export interface SiteSettings extends ReviewableContent {
  name: string;
  brand: BrandContent;
  title: string;
  description: string;
  location: string;
  /** IANA zone for the local time shown beside the location. */
  timeZone: string;
  /** The header's contact button, e.g. "Let’s work together". */
  contactLabel: string;
  email: string;
  /** Footer heading, e.g. "Let’s build something great together." */
  contactHeadline: HeadlineContent;
  navigation: readonly NavigationItem[];
  socialLinks: readonly SocialLink[];
}

/** Hero heading: `before` + one of `words` (cycled on click) + `after`. */
export interface HeadlineContent {
  before: string;
  /** First word renders on the server; the rest cycle on click. */
  words: readonly [string, ...string[]];
  after: string;
}

export interface ProfileContent extends ReviewableContent {
  headline: HeadlineContent;
  introduction: string;
  story: readonly string[];
  portrait?: ImageContent;
}

export interface ProjectMeta {
  label: string;
  value: string;
}

export interface ProjectImage extends ImageContent {
  caption?: string;
  focalPoint?: 'top' | 'center' | 'bottom';
}

export type CaseStudySection =
  | {
      type: 'narrative';
      heading: string;
      /** Paragraphs, with bold, italic and links from Prismic. */
      body: readonly RichParagraph[];
    }
  | {
      type: 'list';
      heading: string;
      items: readonly string[];
    }
  | {
      type: 'links';
      heading: string;
      items: readonly LinkContent[];
    }
  | {
      type: 'metrics';
      heading: string;
      items: readonly { label: string; value: string }[];
    }
  | {
      type: 'gallery';
      heading: string;
      images: readonly ProjectImage[];
    };

/**
 * How a card opens its case study. Each is one animation in
 * components/case-study/transitions.ts (design: data-tx). `expand` is the
 * one book notes use.
 */
export type CaseStudyTransition =
  | 'curtain'
  | 'wipe'
  | 'columns'
  | 'slices'
  | 'typewriter'
  | 'circle'
  | 'stack'
  | 'slide-over'
  | 'cube'
  | 'carousel'
  | 'peel'
  | 'expand';

/** Anything with a case-study page: a project or a side project. */
interface HasCaseStudy {
  /** Page sections, in order. */
  caseStudy: readonly CaseStudySection[];
  /** Defaults to `circle`. */
  transition?: CaseStudyTransition;
}

interface ProjectBase extends ReviewableContent {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  meta: readonly ProjectMeta[];
  images: readonly ProjectImage[];
  /** Pixel scenes shown in place of the screenshots, when set. */
  scenes?: ProjectScenes;
}

/** Sets of project scenes (components/sections/Work/FlightStoryScenes). */
export type ProjectScenes = 'flightstory';

export interface CaseStudyProject extends ProjectBase, HasCaseStudy {
  presentation: 'case-study';
}

export interface ExternalProject extends ProjectBase {
  presentation: 'external';
  href: string;
}

export interface ArchivedProject extends ProjectBase {
  presentation: 'archived';
  archiveHref?: string;
}

export type ProjectContent =
  CaseStudyProject | ExternalProject | ArchivedProject;

export interface SideProjectContent extends ReviewableContent, HasCaseStudy {
  slug: string;
  title: string;
  summary: string;
  state: string;
  tags: readonly string[];
  /** Pixel-art illustration shown above the title. */
  scene: PixelScene;
}

/** The design's pixel-art illustrations (components/sections/Play/PixelArt). */
export type PixelScene = 'peer-to-peer' | 'retrieval' | 'pipeline';

/** One tappable piece of the site's build, with what it does. */
export interface BuildNote {
  label: string;
  note: string;
}

/** The wide featured side project in Play, with tappable notes. */
export interface FeaturedSideProjectContent {
  title: string;
  state: string;
  /** Shown until a piece is picked. */
  prompt: string;
  scene: PixelScene;
  notes: readonly BuildNote[];
}

export interface TimelineEntry extends ReviewableContent {
  title: string;
  subtitle: string;
  period: string;
}

/** A book being read. Its notes get a page of their own. */
export interface ReadingItem extends ReviewableContent {
  slug: string;
  title: string;
  author?: string;
  /** Where to read more about the book. */
  href?: string;
  /** What it is about, in a sentence. */
  note: string;
  /** Why it was picked up. */
  why: string;
  lessons: readonly string[];
  /** How the lessons are being applied. */
  applying: string;
  /**
   * Whether there is anything to read on its own page (why, lessons or
   * applying). Without notes, the book links straight to `href`.
   */
  hasNotes: boolean;
}

/** A short note: an idea, a link worth keeping, an observation. */
export interface NoteItem extends ReviewableContent {
  slug: string;
  title: string;
  body: readonly string[];
  /** The link or source it is about. */
  href?: string;
  image?: ImageContent;
}

export interface InspirationGroup extends ReviewableContent {
  heading: string;
  items: readonly LinkContent[];
}

export interface FaqEntry extends ReviewableContent {
  question: string;
  answer: string;
}

/** The footer FAQ and chat window: heading copy, answerable questions and a fallback. */
export interface FaqContent {
  eyebrow: string;
  title: string;
  intro: string;
  /** The chat window's opening line. */
  greeting: string;
  /** Reply to a typed question that matches no entry. */
  fallback: string;
  /** The note under the chat saying answers are written by AI. */
  disclosure: string;
  /** Where "Email Vinny" writes to. */
  email: string;
  /** Answered questions; each is also offered as a suggestion. */
  entries: readonly FaqEntry[];
}

/** Heading copy for a page section. */
export interface SectionCopy {
  title: string;
  intro?: string;
}

export interface PortfolioContent {
  site: SiteSettings;
  profile: ProfileContent;
  work: SectionCopy;
  projects: readonly ProjectContent[];
  play: SectionCopy;
  /** Title and the large lead line; body paragraphs are profile.story. */
  about: SectionCopy;
  sideProjects: readonly SideProjectContent[];
  /** Picked in the Play slice; the panel is hidden without one. */
  featuredSideProject?: FeaturedSideProjectContent;
  experience: readonly TimelineEntry[];
  awards: readonly TimelineEntry[];
  reading: readonly ReadingItem[];
  notes: readonly NoteItem[];
  inspiration: readonly InspirationGroup[];
  /** Heading copy for the Current reads, notes and inspiration pages. */
  collections: Record<'reading' | 'notes' | 'inspiration', SectionCopy>;
  faq: FaqContent;
}

/**
 * Where a viewer came from: the crawler for bots, the referring app or
 * site for people. Shown as that service's mark and name.
 */
export type VisitorSource =
  | 'chatgpt'
  | 'claude'
  | 'facebook'
  | 'google'
  | 'grok'
  | 'hn'
  | 'linkedin'
  | 'meta'
  | 'slack'
  | 'x';

/**
 * One viewer, shown as an avatar in the hero's live row.
 * Deliberately coarse so live data can be shown without identifying
 * anyone: country only, no city, time, IP or name for people.
 */
export interface Visitor {
  /** Opaque id, stable for the visit; not derived from the visitor. */
  id: string;
  /** People get a face avatar; crawlers a bot avatar. */
  kind: 'person' | 'bot';
  /** Crawler or referrer; replaces the face with its mark when set. */
  source?: VisitorSource;
  /** ISO 3166-1 alpha-2 code, e.g. "US"; shown as a name and flag. */
  countryCode?: string;
  /** Random number picking the face drawing and tint; not an identifier. */
  avatarSeed: number;
  /** The person viewing the page right now. */
  isCurrent?: boolean;
  /**
   * Sample viewer that pads a quiet row. Labelled as not real traffic
   * and left out of the count.
   */
  isExample?: boolean;
}

/*
 * The FlightStory page (flightstory branch): sections written for one job
 * application. Its Prismic models are prefixed fs_; see data/flightstory.ts.
 */

/** A span inside a rich paragraph: bold, italic or a link. */
export interface RichSpan {
  type: 'strong' | 'em' | 'link';
  /** Offsets into the paragraph's text, end exclusive. */
  start: number;
  end: number;
  href?: string;
}

/** A paragraph with its bold, italic and link spans. */
export interface RichParagraph {
  text: string;
  spans: readonly RichSpan[];
}

/** Where a hero card scrolls to. */
export type FlightStoryTarget = 'about' | 'brief' | 'work' | 'play';

/** One of the hero's floating cards. */
export interface HeroCard {
  label: string;
  caption?: string;
  target: FlightStoryTarget;
}

/** One of the FlightStory hero's calls to action. */
export interface HeroButton {
  label: string;
  /** A section anchor such as `#brief`, or any URL. */
  href: string;
  /** Open in a new tab, as the editor chose in Prismic. */
  newTab: boolean;
}

/** The FlightStory hero: a stacked title whose last word changes. */
export interface FlightStoryHero {
  /** Small line above the title, e.g. "I TURN". */
  kicker: string;
  /** The title's fixed lines, e.g. "IDEAS", "INTO". */
  lines: readonly string[];
  /** Cycled on click; the first renders on the server. */
  lastWords: readonly [string, ...string[]];
  /** The solid call to action; by default, to the Monday brief. */
  primary: HeroButton;
  /** The pill beside it; by default, to the work. */
  secondary: HeroButton;
  location: string;
  cards: readonly HeroCard[];
}

/** One step of the media timeline in Why FlightStory. */
export interface Era {
  label: string;
  name: string;
  text: string;
}

/** Why FlightStory: a quote over a row of eras. */
export interface WhyContent {
  title: string;
  quote: string;
  eras: readonly Era[];
}

/** The Monday brief demo's copy; its sample briefs are in code. */
export interface BriefContent extends SectionCopy {
  footnote: string;
}

/** A line of the job posting and where it has been done. */
export interface RoleRow {
  heading: string;
  text: readonly RichParagraph[];
}

/** A culture question with its answer behind a paper wall. */
export interface CultureQuestion {
  question: string;
  answer: readonly RichParagraph[];
}

/** The StevensNotes idea the Monday brief builds: its name and pitch. */
export interface PitchContent {
  name: string;
  /** The pitch, with links (e.g. to Founders Notes and the lab). */
  intro: readonly RichParagraph[];
}

/** The lab: what's being built on nights and weekends. */
export interface LabContent {
  title: string;
  intro: string;
}

/** The illustrations for Meltwater's highlights. */
export type HighlightScene =
  'cache-first' | 'monorepo' | 'connected' | 'standards' | 'summit';

/** One piece of a project's work, with a case study of its own. */
export interface HighlightContent extends ReviewableContent, HasCaseStudy {
  slug: string;
  title: string;
  summary: string;
  /** Slug of the project it shows under. */
  parent?: string;
  scene: HighlightScene;
  tags: readonly string[];
}

/** The sections only the FlightStory page has. */
export interface FlightStorySections {
  hero: FlightStoryHero;
  why: WhyContent;
  brief: BriefContent;
  highlights: readonly HighlightContent[];
  role: SectionCopy & { rows: readonly RoleRow[] };
  culture: SectionCopy & { questions: readonly CultureQuestion[] };
  pitch: PitchContent;
  lab: LabContent;
}

/** The whole FlightStory page: the shared sections plus its own. */
export interface FlightStoryContent extends PortfolioContent {
  flightStory: FlightStorySections;
}
