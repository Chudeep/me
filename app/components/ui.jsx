export function Logo({ className = '' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M22.99 10.15A9.5 9.5 0 1 0 22.99 21.85"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="butt"
      />
      <circle cx="27.6" cy="16" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function ArrowUpRight({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17L17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

export function PageIntro({ title, note, children }) {
  return (
    <main id="main" className="shell pt-14 md:pt-24">
      <h1 className="display max-w-4xl text-[clamp(2.8rem,7vw,5.5rem)]">{title}</h1>
      {note ? (
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--ink-soft)]">{note}</p>
      ) : null}
      <div className="mt-16 md:mt-24">{children}</div>
    </main>
  );
}

/* A margin heading beside its content: the notebook's one repeating structure. */
export function Section({ id, title, children }) {
  return (
    <section id={id} className="spread">
      <h2 className="serif text-2xl italic leading-tight text-[var(--petrol)]">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export function MarginNote({ children, className = '' }) {
  return <p className={`margin-note ${className}`}>{children}</p>;
}
