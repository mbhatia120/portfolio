'use client';

import { useEffect, useState } from 'react';

interface TypingRotatorProps {
  phrases: string[];
  className?: string;
}

export function TypingRotator({ phrases, className }: TypingRotatorProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState(phrases[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (phrases.length <= 1 || paused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const currentPhrase = phrases[phraseIndex] ?? '';
    let delay = isDeleting ? 28 : 48;

    if (!isDeleting && displayed === currentPhrase) {
      delay = 2200;
    } else if (isDeleting && displayed === '') {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayed.length < currentPhrase.length) {
          setDisplayed(currentPhrase.slice(0, displayed.length + 1));
        } else {
          setIsDeleting(true);
        }
      } else {
        if (displayed.length > 0) {
          setDisplayed(currentPhrase.slice(0, displayed.length - 1));
        } else {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayed, isDeleting, paused, phraseIndex, phrases]);

  return (
    <span
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={className}
    >
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-primary"
      />
    </span>
  );
}
