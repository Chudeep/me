import Link from 'next/link';
import InterestMap from './components/interest-map';

export default function HomePage() {
  return (
    <main id="main" className="shell pt-14 md:pt-20">
      <h1 className="display max-w-5xl text-balance text-[clamp(min(3rem,13vw),7vw,6rem)]">
        A curious speck in pursuit of interestingness.
      </h1>

      <div className="mt-12 md:mt-16">
        <InterestMap />
      </div>

      <div className="spread mt-14 border-t border-[var(--line)] pt-8">
        <p className="serif text-2xl italic leading-tight text-[var(--petrol)]">Hello.</p>
        <div>
          <p className="max-w-2xl text-lg leading-relaxed text-[var(--ink-soft)]">
            I’m Chudeep, a lead software engineer at Yubi in Chennai, where I explore distributed
            systems and tinker with AI agents. I like technology that makes people’s lives better.
            Off the clock, it’s books, quizzes, and, for the past year, plenty of board games.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link className="btn-ink" href="/about">
              The longer version
            </Link>
            <Link className="text-link" href="/about#contact">
              Say hello
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
