import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Teach tailwind-merge our custom @theme names so `text-display` is merged
// as a font size (not a color) and `rounded-card` as a radius.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'body',
        'heading-sm',
        'heading-md',
        'display',
        'ui',
        'caption',
        'statement',
        'closing',
        'feature',
        'question',
      ],
      radius: ['panel', 'card', 'media'],
      leading: ['display', 'heading', 'body'],
      tracking: ['label'],
      ease: ['standard', 'expressive', 'expansion'],
    },
  },
});

/**
 * Joins class names (clsx) and resolves Tailwind conflicts (tailwind-merge),
 * so a caller's `className` overrides a component's defaults.
 *
 * @example cn(styles.root, 'prtfo-meta', isActive && 'text-text', className)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
