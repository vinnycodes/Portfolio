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
  id: 'home' | 'work' | 'play' | 'about' | 'contact';
  shortcut?: string;
}

export interface BrandContent {
  /** Plain part of the wordmark, e.g. "Vinny". */
  prefix: string;
  /** Gradient-highlighted part, e.g. "Codes". */
  accent: string;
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
      body: readonly string[];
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

interface ProjectBase extends ReviewableContent {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  meta: readonly ProjectMeta[];
  images: readonly ProjectImage[];
}

export interface CaseStudyProject extends ProjectBase {
  presentation: 'case-study';
  caseStudy: readonly CaseStudySection[];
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
export interface SideProjectContent extends ReviewableContent {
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

export interface ReadingItem extends ReviewableContent {
  title: string;
  author?: string;
  href?: string;
  note?: string;
}

export interface InspirationGroup extends ReviewableContent {
  heading: string;
  items: readonly LinkContent[];
}

export interface FaqEntry extends ReviewableContent {
  question: string;
  answer: string;
}

/** The footer FAQ: heading copy, answerable questions and a fallback. */
export interface FaqContent {
  eyebrow: string;
  title: string;
  intro: string;
  /** Reply to a typed question that matches no entry. */
  fallback: string;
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
  featuredSideProject: FeaturedSideProjectContent;
  experience: readonly TimelineEntry[];
  awards: readonly TimelineEntry[];
  reading: readonly ReadingItem[];
  inspiration: readonly InspirationGroup[];
  faq: FaqContent;
}

/** One visit in the last 24 hours, shown in the hero visitors widget. */
export interface Visitor {
  id: string;
  /** City-level location, e.g. "Los Angeles, CA". */
  location: string;
  /** ISO 3166-1 alpha-2 code, e.g. "US". */
  countryCode: string;
  /** ISO timestamp of the most recent visit. */
  lastSeen: string;
  /** The person viewing the page right now. */
  isCurrent?: boolean;
}
