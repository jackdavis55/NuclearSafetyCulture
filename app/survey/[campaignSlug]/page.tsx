import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import {campaign} from '@/lib/catalogue';
import {PageHeader} from '@/components/page-header';
import {Survey} from '@/components/survey';

export const metadata:Metadata = {title:'Assessment survey'};
export default async function SurveyPage({params}:{params:Promise<{campaignSlug:string}>}) {
  if ((await params).campaignSlug!==campaign.id) notFound();
  return <><PageHeader title="Assessment survey" description="Reflect on your experience of nuclear safety culture over the past three months."/><Survey/></>;
}
