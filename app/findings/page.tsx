import type {Metadata} from 'next';
import Link from 'next/link';
import {FilterBar} from '@/components/filters';
import {FindingsRegister} from '@/components/findings-register';
import {PageHeader} from '@/components/page-header';
import {loadResults,type SearchParams} from '@/lib/results';
export const metadata:Metadata = {title:'Findings & AFIs'};
export default async function Findings({searchParams}:{searchParams:SearchParams}) {
  const result = await loadResults(searchParams);
  return <><PageHeader title="Findings & AFIs" description="Review emerging signals and their evidence before agreeing areas for improvement." campaign/>
    {result.data ? <><FilterBar filters={result.filters} count={result.data.cohortCount}/><FindingsRegister key={JSON.stringify(result.filters)} data={result.data}/><Link className="inline-link section-gap" href="/actions">View example action register →</Link></> :
      <p className="notice" role="alert">{result.error} <Link href="/findings">Reset filters</Link></p>}
  </>;
}
