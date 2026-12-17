import {PageHeader} from '@/components/page-header';
import {Card} from '@/components/ui/card';
export default function Actions() {
  return <><PageHeader title="Action register" description="Illustrative follow-up actions for the fictional Pulse 2026 campaign."/>
    <div className="two-grid">
      <Card><span className="badge">Proposed</span><h2>Explore barriers to speaking up</h2>
        <p><strong>Owner role</strong> · Independent assurance lead</p><p><strong>Example due date</strong> · 15 February 2027</p>
        <p>Hold independently facilitated listening sessions across shifts and consolidate themes without attribution.</p>
        <p><strong>Evidence measure</strong> · Document agreed barriers and follow-up actions with workforce representatives.</p>
      </Card>
      <Card><span className="badge">Verification</span><h2>Review corrective-action effectiveness</h2>
        <p><strong>Owner role</strong> · Corrective action programme lead</p><p><strong>Example due date</strong> · 31 March 2027</p>
        <p>Review the quality of closure evidence and recurrence for a sample of completed actions.</p>
        <p><strong>Evidence measure</strong> · Independent verification and agreed closure criteria before reassessment.</p>
      </Card>
    </div>
  </>;
}
