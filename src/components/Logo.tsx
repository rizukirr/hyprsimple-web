import React from 'react';

export type LogoTone = 'theme' | 'dark' | 'light' | 'mono-dark' | 'mono-light';

const TONES: Record<LogoTone, { left: string; accent: string; secondary: string }> = {
  theme: { left: 'var(--color-ink)', accent: 'var(--color-accent)', secondary: 'var(--color-syn-keyword)' },
  dark: { left: '#D8D9F7', accent: '#38BDF8', secondary: '#B49CF5' },
  light: { left: '#0B0F19', accent: '#0284C7', secondary: '#6D28D9' },
  'mono-dark': { left: '#F1F5FF', accent: '#F1F5FF', secondary: '#F1F5FF' },
  'mono-light': { left: '#0B0F19', accent: '#0B0F19', secondary: '#0B0F19' },
};

export default function Logo({
  size = 24,
  tone = 'theme',
  className,
}: {
  size?: number;
  tone?: LogoTone;
  className?: string;
}): React.ReactNode {
  const { left, accent, secondary } = TONES[tone];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="10" y="10" width="13" height="44" rx="4" fill={left} />
      <rect x="27" y="27" width="10" height="10" rx="3" fill={accent} />
      <rect x="41" y="10" width="13" height="20" rx="4" fill={accent} />
      <rect x="41" y="34" width="13" height="20" rx="4" fill={secondary} />
    </svg>
  );
}
