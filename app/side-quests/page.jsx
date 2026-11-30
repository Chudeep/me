import { sideQuests } from '../content';
import NightSky from '../components/night-sky';
import { MarginNote, PageIntro } from '../components/ui';

export const metadata = {
  title: 'Side quests',
  description:
    'Projects, experiments, and half-finished ideas: Whatsinthebox, medical assistants, social networks, computer vision, and this website.',
};

export default function SideQuestsPage() {
  return (
    <PageIntro
      title="Experiments that escaped the workbench."
      note="Some things shipped; some taught me enough and stopped."
    >
      <MarginNote className="mb-6">Kept as they were, not cleaned up.</MarginNote>
      <NightSky quests={sideQuests} />
    </PageIntro>
  );
}
