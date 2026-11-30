import Link from 'next/link';
import { PageIntro } from './components/ui';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PageIntro title="Nothing at this spot." note="The page you were looking for isn’t here.">
      <Link className="btn-ink" href="/">
        Back to the cover
      </Link>
    </PageIntro>
  );
}
