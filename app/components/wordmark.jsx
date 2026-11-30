'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Logo } from './ui';

export default function Wordmark() {
  const [scrolled, setScrolled] = useState(false);
  const [pointed, setPointed] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    // Two thresholds, so small scrolls near the top do not make the name flicker.
    const onScroll = () => setScrolled((was) => window.scrollY > (was ? 8 : 48));
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The name shows at the top of a page, then tucks into the mark until asked for.
  const open = !scrolled || pointed || focused;

  return (
    <Link
      href="/"
      className={`wordmark ${open ? 'wordmark-open' : ''}`}
      onPointerEnter={(event) => {
        // Touch screens have no hover; a tap goes to the cover, where the name shows.
        if (event.pointerType === 'mouse') setPointed(true);
      }}
      onPointerLeave={() => setPointed(false)}
      onFocus={(event) => setFocused(event.currentTarget.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
    >
      <span className="sr-only">Chudeep Shankar</span>
      {/* The mark's C is the first letter of the name. */}
      <Logo />
      <span aria-hidden="true" className="wordmark-name">
        <span className="serif">hudeep Shankar</span>
      </span>
      {/* The speck: beside the C when closed, a full stop after the name when open. */}
      <span aria-hidden="true" className="wordmark-speck" />
    </Link>
  );
}
