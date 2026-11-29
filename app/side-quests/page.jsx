import { sideQuests } from '../content';
import { ArrowUpRight, MarginNote, PageIntro } from '../components/ui';

export const metadata = {
  title: 'Side quests',
  description:
    'Projects, experiments, and half-finished ideas: Whatsinthebox, medical assistants, social networks, computer vision, and this website.',
};

/* Shipped quests run solid to an end point; archived ones trail off. */
function Branch({ shipped }) {
  return (
    <svg viewBox="0 0 80 24" aria-hidden="true" className="branch">
      <path
        d="M8 0 C 8 8, 24 11.5, 68 11.5"
        className={shipped ? undefined : 'branch-faded'}
      />
      <circle cx="68" cy="11.5" r="5" className={shipped ? 'branch-end' : 'branch-open'} />
    </svg>
  );
}

export default function SideQuestsPage() {
  return (
    <PageIntro
      title="Experiments that escaped the workbench."
      note="Some things shipped; some taught me enough and stopped."
    >
      <MarginNote className="mb-8">Kept as they were, not cleaned up.</MarginNote>

      <ul>
        {sideQuests.map((quest) => (
          <li key={quest.title} className="quest">
            <Branch shipped={quest.status === 'Shipped'} />
            <div className="min-w-0 pb-14">
              <h2 className="serif text-3xl leading-tight">
                {quest.href ? (
                  <a
                    className="title-link"
                    href={quest.href}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {quest.title}
                    <ArrowUpRight className="ml-1 inline h-4 w-4" />
                  </a>
                ) : (
                  quest.title
                )}
              </h2>
              <p className="entry-when mt-1">
                {quest.status}, {quest.year.replace(' —', ' onwards')}
              </p>
              <p className="mt-3 max-w-2xl leading-relaxed text-[var(--ink-soft)]">{quest.body}</p>
              <p className="mt-2 text-sm text-[var(--muted)]">{quest.stack.join(', ')}</p>
            </div>
          </li>
        ))}
      </ul>
    </PageIntro>
  );
}
