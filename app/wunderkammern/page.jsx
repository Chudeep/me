import { MarginNote, PageIntro } from '../components/ui';

export const metadata = {
  title: 'Wunderkammern',
  description:
    'A cabinet of curiosities for essays, recommendations, and notes. Coming soon.',
};

const drawers = [
  {
    title: 'Essays',
    description: 'Longer pieces about systems, tools, and the shape of the work.',
  },
  {
    title: 'Recommendations',
    description: 'Books, films, games, and other things worth passing on.',
  },
  {
    title: 'Notes',
    description: 'Short observations that do not need an essay.',
  },
];

export default function WunderkammernPage() {
  return (
    <PageIntro
      title="A cabinet of curiosities."
    >
      <MarginNote className="mb-6">The drawers are being labelled.</MarginNote>

      <div className="cabinet">
        {drawers.map((drawer) => (
          <section key={drawer.title} className={`drawer drawer-${drawer.title.toLowerCase()}`}>
            <span aria-hidden="true" className="drawer-knob" />
            <h2 className="drawer-plate">{drawer.title}</h2>
            <p className="max-w-xs text-[var(--ink-soft)]">{drawer.description}</p>
          </section>
        ))}
        {['a', 'b', 'c'].map((blank) => (
          <div key={blank} aria-hidden="true" className={`drawer drawer-blank drawer-${blank}`}>
            <span className="drawer-knob" />
          </div>
        ))}
      </div>
    </PageIntro>
  );
}
