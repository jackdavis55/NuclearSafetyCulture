import Link from 'next/link';
import {PageHeader} from '@/components/page-header';
export default function NotFound() {
  return <><PageHeader title="Page unavailable" description="Check the survey link or return to the overview."/><Link className="inline-link" href="/">Return to overview →</Link></>;
}
