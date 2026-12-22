import type { ComponentProps } from 'react';

import type { SocialPlatform } from '@/types/content';

type IconProps = Omit<ComponentProps<'svg'>, 'children'> & {
  /** Rendered width and height in px. Defaults to 20. */
  size?: number;
};

/**
 * Shared SVG frame for every icon: 24×24 viewBox, sized by `size`, colored
 * by `currentColor`, and hidden from assistive technology (label the
 * surrounding control instead).
 */
function Svg({
  size = 20,
  ...props
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  );
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

/** Envelope outline. */
export function MailIcon(props: IconProps) {
  return (
    <Svg {...stroke} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </Svg>
  );
}

/** LinkedIn logo. */
export function LinkedInIcon(props: IconProps) {
  return (
    <Svg fill="currentColor" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </Svg>
  );
}

/** GitHub logo. */
export function GitHubIcon(props: IconProps) {
  return (
    <Svg fill="currentColor" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </Svg>
  );
}

/** X (Twitter) logo. */
export function TwitterIcon(props: IconProps) {
  return (
    <Svg fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </Svg>
  );
}

/** Sun, shown while the dark theme is active (click → light). */
export function SunIcon(props: IconProps) {
  return (
    <Svg {...stroke} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </Svg>
  );
}

/** Crescent moon, shown while the light theme is active (click → dark). */
export function MoonIcon(props: IconProps) {
  return (
    <Svg {...stroke} {...props}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
    </Svg>
  );
}

/** Check mark, shown after copying. */
export function CheckIcon(props: IconProps) {
  return (
    <Svg {...stroke} strokeWidth={2.4} {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Svg>
  );
}

/** Two sparkles, on the chat button. */
export function SparkIcon(props: IconProps) {
  return (
    <Svg fill="currentColor" {...props}>
      <path d="M12 2l2.2 6.3L20.5 10l-6.3 1.7L12 18l-2.2-6.3L3.5 10l6.3-1.7zM19 15l1 2.7 2.7 1-2.7 1-1 2.7-1-2.7-2.7-1 2.7-1z" />
    </Svg>
  );
}

/** Map pin, before a location. */
export function MapPinIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" {...stroke} />
      <circle cx="12" cy="10" r="2.6" fill="currentColor" />
    </Svg>
  );
}

/** Icon for each social platform in site content. */
export const socialIcons: Record<
  SocialPlatform,
  (props: IconProps) => React.JSX.Element
> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
};

/** Four corners pointing out: enter full screen. */
export function ExpandIcon(props: IconProps) {
  return (
    <Svg {...stroke} {...props}>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </Svg>
  );
}

/** Four corners pointing in: leave full screen. */
export function CollapseIcon(props: IconProps) {
  return (
    <Svg {...stroke} {...props}>
      <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
    </Svg>
  );
}
