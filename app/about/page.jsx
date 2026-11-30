import { contactLinks, education, experience, recognition } from '../content';
import { ArrowUpRight, MarginNote, PageIntro, Section } from '../components/ui';

export const metadata = {
  title: 'About',
  description:
    'About Chudeep Shankar — lead software engineer at Yubi in Chennai. Work, education, awards, and an open invitation to share a thought.',
};

const email = contactLinks.find((link) => link.label === 'Email');

/* The stretch of trail between one role and the next, bending alternate ways. */
function Segment({ flip }) {
  return (
    <svg
      viewBox="0 0 40 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`route-segment ${flip ? '-scale-x-100' : ''}`}
    >
      <path d="M20 0 C 20 25, 36 25, 36 50 S 20 75, 20 100" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Records({ items }) {
  return (
    <ul className="space-y-5">
      {items.map((item) => (
        <li key={item.title}>
          <p className="serif text-xl leading-snug">{item.title}</p>
          <p className="mt-1 text-sm text-[var(--muted)]">{item.detail}</p>
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <PageIntro title="The longer version.">
      <div className="space-y-20 md:space-y-28">
        <Section id="context" title="A little context">
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-[var(--ink-soft)]">
            <p>
              Engineer, reader, and quizzer, roughly in that order depending on the day. I like
              picking apart systems to see why they work.
            </p>
            <p>
              In 2010 I went to a NASA space camp and commanded my batch in the flight simulator.
              We took off and landed. Space has stayed on my map since.
            </p>
          </div>
        </Section>

        <Section id="work" title="Where I’ve worked">
          <ol className="route">
            {experience.map((item, index) => (
              <li key={item.company} className="route-stop">
                {index < experience.length - 1 ? <Segment flip={index % 2 === 1} /> : null}
                <span
                  aria-hidden="true"
                  className={`route-dot ${index === 0 ? 'route-dot-now' : ''}`}
                />
                <p className="entry-when">{item.year}</p>
                <div>
                  <h3 className="serif text-3xl leading-tight">
                    {item.href ? (
                      <a
                        className="title-link"
                        href={item.href}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {item.company}
                        <ArrowUpRight className="ml-1 inline h-4 w-4" />
                      </a>
                    ) : (
                      item.company
                    )}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--petrol)]">{item.role}</p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-[var(--ink-soft)]">
                    {item.description}
                  </p>
                  <p className="mt-2 text-sm text-[var(--muted)]">{item.stack.join(', ')}</p>
                </div>
              </li>
            ))}
          </ol>
          <MarginNote className="mt-10">Happy to swap stories about any of these.</MarginNote>
        </Section>

        <Section id="field-log" title="Field log">
          <div className="grid gap-12 sm:grid-cols-2">
            <div>
              <h3 className="mb-5 text-sm font-semibold">Education</h3>
              <Records items={education} />
            </div>
            <div>
              <h3 className="mb-5 text-sm font-semibold">Awards</h3>
              <Records items={recognition} />
            </div>
          </div>
          <p className="annotation mt-10 max-w-2xl">
            Also: school house captain, Kho-kho captain, college robotics team, quiz club, and eco
            club representative.
          </p>
        </Section>

        <Section id="contact" title="Share a thought">
          <p className="max-w-2xl text-lg leading-relaxed text-[var(--ink-soft)]">
            The best part of keeping this notebook is meeting other curious people. If you’re
            building something useful, strange, or both, I’d like to hear about it. Or just tell me
            the last thing that kept you pondering for an hour.
          </p>
          <a
            href={email.href}
            className="serif mt-8 inline-block break-all text-[clamp(1.8rem,5vw,3.5rem)] text-[var(--petrol)] underline decoration-1 underline-offset-8"
          >
            {email.href.replace('mailto:', '')}
          </a>
          <MarginNote className="mt-6">Long, curious emails are welcome.</MarginNote>
        </Section>
      </div>
    </PageIntro>
  );
}
