import type {Metadata} from 'next';
import {PageHeader} from '@/components/page-header';
import {Card} from '@/components/ui/card';
import {domains,questions} from '@/lib/catalogue';
import sources from '@/data/catalogue/sources.json';

export const metadata: Metadata = {title:'Methodology'};
export default function Methodology() {
  return <><PageHeader title="Methodology" description="Questionnaire v1.0, framework mapping, scoring and interpretation."/>
    <div className="two-grid">
      <Card><h2>Instrument and interpretation</h2>
        <p>The questionnaire has 36 original statements across nine equally sized dimensions. It asks about the previous three months. Framework links are interpretive and support discussion.</p>
        <p>Validate and pilot the instrument with specialists and workforce representatives before real use. Scores describe perceptions. Triangulate them through interviews, observations, corrective-action evidence and independent assurance.</p>
        <p>This exploratory survey has no external norms, regulatory approval or compliance grades. ONR’s validated NISCI is a separate instrument.</p>
      </Card>
      <Card><h2>Scoring and confidentiality</h2>
        <ul className="text-list"><li>Ratings 4–5 are favourable, 3 is neutral and 1–2 are unfavourable. Means use the 1–5 scale.</li>
          <li>Percentages use applicable answers. Explicit N/A responses are reported separately and excluded from scores.</li>
          <li>The overall score pools applicable answers across 36 items. Dimension scores pool answers across four items.</li>
          <li>Demo cohorts need at least 10 responses. Each published item and dimension needs at least 10 applicable contributors, and each dimension requires all four items to pass.</li>
          <li>Campaign coverage uses the 500 eligible staff in the fictional campaign. Subgroup eligibility is unavailable.</li></ul>
      </Card>
      <Card><h2>Illustrative signal categories</h2>
        <ul className="text-list"><li><strong>Concern</strong> · Favourable below 55% or unfavourable at least 25%.</li>
          <li><strong>Strength</strong> · Favourable at least 75% and unfavourable at most 15%.</li>
          <li><strong>Candidate AFI</strong> · Other reportable results.</li>
          <li><strong>Monitor</strong> · Data-quality or review hold. N/A above 30% prompts a review of applicability.</li></ul>
        <p>Concern takes precedence. Thresholds use unrounded values and are illustrative. Human review is required before confirming a finding.</p>
      </Card>
      <Card><h2>Source frameworks</h2><ul className="text-list">
        {sources.map(source=><li key={source.url}><a className="inline-link" href={source.url}>{source.label}</a></li>)}
      </ul></Card>
    </div>
    <Card className="section-gap"><h2>Dimension crosswalk</h2>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Dimension crosswalk"><table>
        <thead><tr>{['Dimension','INPO / WANO','NRC','ONR','INSAG-4'].map(label=><th key={label}>{label}</th>)}</tr></thead>
        <tbody>{domains.map(domain=><tr key={domain.id}><th scope="row">{domain.name}</th><td>{domain.inpoWano}</td><td>{domain.nrc}</td><td>{domain.onr}</td><td>{domain.insagSection}</td></tr>)}</tbody>
      </table></div>
      <details className="review-section"><summary>Questionnaire v1.0 · 36 items</summary><ol className="text-list">
        {questions.map(item=><li key={item.id}><strong>{item.id}</strong> {item.text}</li>)}
      </ol></details>
    </Card>
  </>;
}
