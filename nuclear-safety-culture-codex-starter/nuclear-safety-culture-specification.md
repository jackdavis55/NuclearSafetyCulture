# Nuclear Safety Culture | Application specification
**Product and technical specification for VS Code + Codex** · v1.0 · 16 December 2026  
**Target:** Next.js App Router, TypeScript, shadcn/ui, Tailwind CSS, Lucide, Recharts, Supabase and Vercel.

## 0. Start here — instructions for Codex

Build a responsive, deployable application from this specification and the supplied JSON fixture. The HTML prototype and PNG are visual references: implement the components properly in Next.js using shadcn/ui and Lucide, not by copying a static HTML page. Do not describe the custom assessment as validated or approved by any regulator. Do not connect real workforce information to the public demo.

**Files supplied alongside this document**

- `nuclear-safety-culture-demo-data.json`: versioned question catalogue, dimensions, demographics, hierarchy, campaign and 384 fictional responses. Ratings are ordered by question ID as defined in the catalogue.
- `generate_sample.py`: deterministic generator; rerun with Python 3 to regenerate the fixture. No external dependencies.
- `nuclear-safety-culture-prototype.html`: independent, offline, interactive visual prototype using the same synthetic fixture. Landing, dashboard, survey, invitations and findings. It does not persist submissions or send email.
- `nuclear-safety-culture-dashboard.png`: data-driven static visual reference (not a browser screenshot).

**Implementation prompt:** “Read this entire specification. Build Nuclear Safety Culture in this repository with Next.js App Router, strict TypeScript, shadcn/ui, Lucide, Recharts and Supabase. First implement typed catalogue and scoring, fixture-backed routes and testable dashboard, then survey, invitation preview, authenticated administration for private mode, database migrations and isolated demo seed. Use this document's rules and acceptance tests. Use the included fixture to match the visual reference's data, not hard-coded KPI numbers. Keep the public demo read-only except for ephemeral survey practice. Never expose individual live answers, secrets or identifiable invitation details. Run lint, typecheck, unit and browser tests; document deployment and any blockers. Stop before using real staff data.”

## 1. Purpose, scope and success

Nuclear Safety Culture is a diagnostic staff perception survey to help nuclear organisations understand where cultural practices appear strong and where further enquiry and improvement may be needed. It supports an iterative evidence cycle: agree scope → invite → collect → analyse → triangulate → agree actions → share learning → reassess. It is for all roles that could influence nuclear safety, including support functions, supply chain personnel and contractors where in scope.

Outputs: response coverage (against eligible population where known); distribution and favourable percentage by dimension and item; radar and stacked-bar profiles; comparisons by department, group, team and approved demographics; evidence-linked candidate Strengths, Concerns and Areas for Improvement (AFIs); an action register; aggregated reports with denominators, suppression and survey version. Results are perceptions, not reactor condition indicators, regulator compliance grades or proof of safety. There is no universal pass/fail score. Never evaluate individual staff or create nationality/age/gender rankings.

Audience: workers (survey only), culture assessment coordinator (campaigns, published results, invitations), analyst/independent assurance (approved aggregates, review), manager (authorised aggregate scope and action tracking), public visitor (synthetic demo ONLY). In production use least privilege, independent stewardship and workforce representative input.

## 2. Research and interpretation

Sources below were consulted on 16 December 2026. The crosswalk is interpretive, not an official equivalence table. The question wording is original. Short trait labels identify source concepts; they are not claims of formal conformity. Obtain the current controlled documents and local safety culture guidance before operational adoption.

| Ref | Primary source / location | Implication |
|---|---|---|
| IAEA | [Safety Culture, Safety Series 75-INSAG-4 (1991)](https://www-pub.iaea.org/MTCD/Publications/PDF/Pub882_web.pdf), §§2–4, particularly §3.1 policy, §3.2 managers, §3.3 individuals | Establish priority for nuclear safety at policy level, then evidence it through leadership, training, resources, supervision and individual behaviour. Look for curiosity, prudence, communication, competence and ownership rather than merely procedural compliance. |
| INPO | [INPO 12-012 Rev. 1, Traits of a Healthy Nuclear Safety Culture (April 2013)](https://www.cncan.ro/assets/Instalatii-nucleare-controlate/Cultura-de-securitate-nucleara/Traits-of-a-Healthy-Nuclear-Safety-Culture-INPO-12-012-rev.1-Apr2013.pdf) (INPO document hosted by Romania's nuclear regulator), trait/attribute sections | Practical behavioural markers across individual, management and system commitments. Give special attention to identifying and correcting issues and a safety-conscious work environment. |
| WANO | [WANO PL 2013-1, Traits of a Healthy Nuclear Safety Culture, pocketbook](https://www.wano.info/wp-content/uploads/2024/07/WANO-PL-2013-1-Pocketbook-English.pdf), three categories and ten traits | Shared industry language with INPO; enables cross-team discussion and longitudinal monitoring. Trends and context matter more than an absolute score. |
| NRC | [Safety Culture Policy Statement (2011, 76 FR 34773)](https://www.nrc.gov/facilities-safety/safety-culture/safety-culture-policy-statement); [Trait Talk](https://www.nrc.gov/facilities-safety/safety-culture/outreach-and-education-materials) | Nine policy traits; use safety over competing objectives and a safe reporting climate as organising principles. Policy expectation is commensurate with activity and significance; the survey is not a regulatory inspection. |
| NRC-CL | [NUREG-2165, Safety Culture Common Language (March 2014)](https://www.nrc.gov/regulations-legislation/nureg-series-publications/publications-prepared-by-nrc-staff/sr2165) | Common industry/regulator language treats decision-making as a distinct tenth trait; the 2011 policy statement did not list it separately. |
| ONR | [Safety Culture: Definition and Model, Issue 1](https://www.onr.org.uk/media/g3jhg5nt/safety-culture-definition-and-model-issue-1.pdf), model pp. 5–12; [NISCI](https://www.onr.org.uk/our-expertise/nuclear-industry-safety-culture-inventory-nisci); [Safety Assessment Principles, 2014 edition rev 1 (2020)](https://www.onr.org.uk/media/pobf24xm/saps2014.pdf), leadership and management for safety §§73–76 | Six dimensions and 15 attributes capturing senior and line management, immersion, accountability, challenge, reporting. Involve diverse evidence sources and avoid sole reliance on quantitative indicators. The NISCI survey itself is validated and cannot be modified and still represented as NISCI. |
| ONR context | [NISCI launch, June 2025](https://www.onr.org.uk/news/all-news/2025/06/new-safety-culture-measurement-tool-developed-for-britain-s-nuclear-industry); [one-year update, June 2026](https://www.onr.org.uk/news/all-news/2026/06/improving-nuclear-safety-culture-with-the-nuclear-industry-safety-culture-inventory) | NISCI is available in 60/30/15-item forms; first-time users follow official requirements for benchmarking. Use the official instrument where an organisation requires validated UK industry comparisons. Nuclear Safety Culture has no external norms. |

### 2.1 Harmonised reporting structure

Nine bespoke, equal-length reporting dimensions (4 items each). Combining decision-making and work processes gives 36 items while keeping all ten INPO/WANO traits visible through item mappings. Senior versus line leadership is visible at Q01–04. The NRC policy has nine traits, but this app's nine dimensions are **not** the same nine as NRC, because of the combined domain. INPO and WANO use slightly different wording for leadership and communication; the shared abbreviations below are used as catalogue metadata.

| Dimension | Trait mapping (INPO/WANO) | NRC policy and common-language link | ONR conceptual link | INSAG-4 basis |
|---|---|---|---|---|
| Leadership commitment | LA | LA | Senior leadership; line management | Policy, managers |
| Personal accountability | PA | PA | Accountability; immersion | Responsibilities of managers and staff |
| Questioning attitude | QA | QA | Challenge | Questioning and alertness |
| Safety communication | CO | CO | Senior leadership; line management; immersion; reporting | Information exchange |
| Decisions & work control | DM, WP | WP; DM in common language | Line management; challenge; informed compliance | Prudence, work control |
| Respect & just culture | WE, PA | WE, PA | Immersion; accountability | Motivation, fair management |
| Continuous learning | CL | CL | Immersion; challenge | Competence, training, review |
| Problem resolution | PI | PI | Challenge; accountability; reporting | Review, correction |
| Speaking up & reporting | RC | RC | Reporting | Management responsiveness, information exchange |

ONR attributes represented include communication/consistency/openness for both management levels; feeling valued and engaged; accountability and just culture; questioning and weak-signal sensitivity; feeling safe, confidence and informed compliance. These are coverage mappings, not six ONR subscale scores.

### 2.2 Validity and deployment in a nuclear organisation

Before real use: review content with nuclear safety culture specialists and diverse workforce representatives; cognitive interview and pilot across roles, languages and shifts; assess readability, response distributions, missingness, item-total correlations, reliability (ordinal alpha/omega where appropriate), factor structure and measurement invariance before comparing demographic groups. Reword or translate through a controlled review and freeze a version. Validate thresholds and interpretation with qualified human-factors/organisational psychology support. Evaluate voluntariness, accessibility, survey fatigue, response bias, fear of disclosure and non-response. Do not confuse favourable perceptions with objective controls; use interviews, observations, independent assurance, operating experience, corrective-action effectiveness and qualitative indicators to verify each pattern. Do not suppress discussion of safety simply because an aggregate score is high.

## 3. Survey instrument v1.0 (36 original items)

**Intro copy:** “This assessment helps us understand how nuclear safety is valued and practised across the organisation. Please answer based on your own experience of work during the past three months. There are no right or wrong answers. Participation is voluntary; choose ‘Not applicable / unable to judge’ if you cannot reasonably assess a statement. Demographic details are optional. Results are reported in groups only, with small cohorts withheld. Do not include names, identifying details or security-sensitive information. This survey is not an urgent safety concern reporting channel: please use your established reporting and escalation arrangements for immediate concerns.”

**Estimated time:** 8–12 minutes (estimate to confirm in pilot). All items positively keyed; no reverse-coded items; all presented as statements to minimise confusion. Acknowledge possible acquiescence bias; don't add confusing reversed items without piloting. Survey order: dimensions in catalogue order, four items per section.

| Score | Label |
|---|---|
| 1 | Strongly disagree |
| 2 | Disagree |
| 3 | Neither agree nor disagree |
| 4 | Agree |
| 5 | Strongly agree |
| null | Not applicable / unable to judge (excluded from scores) |

Treat unanswered separately from intentional N/A: user selects a response or N/A for each item. Store N/A explicitly as null with all 36 question IDs present. Survey step can be reviewed before final submission. Survey is optional; user may abandon without sending answers. No free-text in v1 to minimise identification and sensitive operational information.

| ID | Dimension | Original survey statement | INPO/WANO | ONR conceptual attribute | INSAG-4 |
|---|---|---|---|---|---|
| Q01 | Leadership commitment | Senior leaders demonstrate through their decisions that nuclear safety takes priority over delivery pressures. | LA; DM | Senior leadership – consistency | §3.1; 3.2 |
| Q02 | Leadership commitment | Senior leaders explain the nuclear safety implications of major organisational decisions. | LA; CO | Senior leadership – communication | §3.1; 3.2 |
| Q03 | Leadership commitment | My immediate manager acts consistently with the nuclear safety expectations they set. | LA | Line management – consistency | §3.1; 3.2 |
| Q04 | Leadership commitment | My immediate manager makes time to understand nuclear safety challenges faced by our team. | LA; WE | Line management – openness | §3.1; 3.2 |
| Q05 | Personal accountability | People in my team understand their personal responsibilities for nuclear safety. | PA | Accountability – presence | §3.2; 3.3 |
| Q06 | Personal accountability | People in my team take ownership of safety-related commitments until they are fulfilled. | PA | Accountability – presence | §3.2; 3.3 |
| Q07 | Personal accountability | I understand how my own work contributes to nuclear safety, even when its effects are indirect. | PA | Immersion – engaged | §3.2; 3.3 |
| Q08 | Personal accountability | People in my team take action when they notice work falling below agreed safety standards. | PA; PI | Accountability – presence | §3.2; 3.3 |
| Q09 | Questioning attitude | People in my team challenge assumptions when the evidence is uncertain. | QA | Challenge – questioning attitude | §3.3 |
| Q10 | Questioning attitude | People pause work or decisions when safety conditions are unclear. | QA; DM | Challenge – questioning attitude | §3.3 |
| Q11 | Questioning attitude | Small deviations from expected conditions are treated as possible warning signs. | QA; PI | Challenge – sensitivity to weak signals | §3.3 |
| Q12 | Questioning attitude | Constructive challenge is welcomed regardless of the person's seniority. | QA; WE | Challenge – questioning attitude | §3.3 |
| Q13 | Safety communication | People receive the safety information they need before starting their work. | CO; WP | Line management – communication | §3.3 |
| Q14 | Safety communication | Safety-relevant information is passed reliably between teams and work groups. | CO; PA | Line management – communication | §3.3 |
| Q15 | Safety communication | Managers explain why important safety requirements apply, rather than just what must be done. | CO | Reporting – informed compliance | §3.3 |
| Q16 | Safety communication | I receive clear information about significant lessons that affect my work. | CO; CL | Immersion – engaged | §3.3 |
| Q17 | Decisions & work control | When delivery objectives conflict with nuclear safety requirements, safety requirements determine the outcome. | DM; LA | Line management – consistency | §3.2; 3.3 |
| Q18 | Decisions & work control | Decisions affecting nuclear safety account for uncertainty before work proceeds. | DM; QA | Challenge – sensitivity to weak signals | §3.2; 3.3 |
| Q19 | Decisions & work control | Work is planned with sufficient time and resources to meet nuclear safety requirements. | WP; LA | Line management – consistency | §3.2; 3.3 |
| Q20 | Decisions & work control | People follow approved work controls rather than relying on informal shortcuts. | WP; PA | Reporting – informed compliance | §3.2; 3.3 |
| Q21 | Respect & just culture | People in my team are treated with respect regardless of role or background. | WE | Immersion – feeling valued | §3.2; 3.3 |
| Q22 | Respect & just culture | When mistakes occur, managers seek to understand the circumstances before assigning individual responsibility. | WE; PI | Accountability – just culture | §3.2; 3.3 |
| Q23 | Respect & just culture | People who contribute to improving nuclear safety feel that their input is valued. | WE; LA | Immersion – feeling valued | §3.2; 3.3 |
| Q24 | Respect & just culture | Relevant staff are actively involved in improving the safety of their work. | WE; WP | Immersion – engaged | §3.2; 3.3 |
| Q25 | Continuous learning | Training prepares me for the nuclear safety responsibilities of my role. | CL; LA | Immersion – engaged | §3.2; 3.3 |
| Q26 | Continuous learning | Our team uses relevant experience from other organisations to improve its work. | CL | Challenge – sensitivity to weak signals | §3.2; 3.3 |
| Q27 | Continuous learning | People discuss near misses to understand what can be learned from them. | CL; PI | Challenge – sensitivity to weak signals | §3.2; 3.3 |
| Q28 | Continuous learning | Lessons from past events are incorporated into everyday working practices. | CL; WP | Immersion – engaged | §3.2; 3.3 |
| Q29 | Problem resolution | Potential nuclear safety problems are recorded even when they have not yet caused harm. | PI; QA | Challenge – sensitivity to weak signals | §3.2 |
| Q30 | Problem resolution | Safety-related problems are investigated to understand their underlying causes. | PI | Accountability – just culture | §3.2 |
| Q31 | Problem resolution | Corrective actions are completed within timescales that reflect their safety significance. | PI | Accountability – presence | §3.2 |
| Q32 | Problem resolution | The effectiveness of safety-related corrective actions is checked after implementation. | PI; CL | Reporting – confidence | §3.2 |
| Q33 | Speaking up & reporting | I can raise a nuclear safety concern without fearing unfair consequences. | RC | Reporting – feeling safe | §3.2; 3.3 |
| Q34 | Speaking up & reporting | I know which reporting route to use if raising a concern through my management chain is uncomfortable. | RC | Reporting – informed compliance | §3.2; 3.3 |
| Q35 | Speaking up & reporting | People who raise nuclear safety concerns are taken seriously. | RC; WE | Reporting – confidence | §3.2; 3.3 |
| Q36 | Speaking up & reporting | I trust that nuclear safety concerns will receive an appropriate response. | RC; PI | Reporting – confidence | §3.2; 3.3 |

### 3.1 Demographics

Use centrally approved categorical taxonomies (not free text or direct identifiers). All optional; include Prefer not to say / Not specified. Allow employment arrangements and roles without collecting job titles. Never score people differently by demographic.

| Field | Example values (fictional smoke-test configuration) |
|---|---|
| Nationality | UK, Irish, French, Indian, Other / multiple, Prefer not to say. Replace with locally appropriate broad categories; consider omitting nationality unless a justified inclusion/equity objective and agreed privacy protections exist. Not a proxy for ethnicity or competence. |
| Age | 18–29, 30–39, 40–49, 50–59, 60+, Prefer not to say |
| Gender | Woman, Man, Non-binary / self-described (no write-in), Prefer not to say |
| Role | Individual contributor, Supervisor / team lead, Manager, Contractor, Prefer not to say (separate role and employment status in future iterations) |
| Department | Operations, Engineering, Maintenance, Safety & Assurance |
| Group | Dependent on department; e.g. Operations → Control operations / Field operations |
| Team | Dependent on selected group; e.g. Control operations → Control A / Control B |

If department changes, clear group and team; if group changes, clear team. If no department/group is selected, descendants list all permitted scoped values or remain disabled; keep same behavior in filters and questionnaire (fixture uses descendants disabled until parent chosen). Include “Not specified” for organisational membership where needed. Real taxonomy labels are frozen per campaign to maintain comparability. Do not require manager name or exact birth date.

## 4. UX and information architecture

Product name: Nuclear Safety Culture (not a claim of affiliation). Brand style: professional, technical, measured; restrained botanical teal and green, navy-charcoal sidebar, lightly tinted dashboard surface, thin borders, mathematical charts, simple Lucide icons.

| Route | Function |
|---|---|
| `/` | Landing: purpose, how assessment works, outputs, confidentiality, source framework links, start survey and explore demo buttons. |
| `/dashboard` | Cohort filters, summary cards, radar, Likert distributions, organisation comparison, question drilldown, signals. |
| `/findings` | Filterable evidence register of Strength / Concern / Candidate AFI / Monitor; detail drawer with denominator, item evidence, crosswalk, review guidance. |
| `/survey/[campaignSlug]` | Intro and consent acknowledgement → optional demographics → 9 question sections → review → thanks. Public demo uses an ephemeral sample run; private campaign uses valid invitation or approved access. |
| `/invitations` | Public demo: preview invitation, copy demo link, preview QR and reminder; no email delivery. Live: authorised coordinator shares real campaign invitations and sees aggregate coverage. |
| `/methodology` | Scoring rules, sources, suppression explanations, survey version, validation limitations. |
| `/admin/campaigns` | Private only: create/open/close/version campaign; define eligible population, approved categories, schedule, and publication scopes. |
| `/actions` | Live authorised: evidence-based action tracking and closure/effectiveness review. Demo can show fictional read-only examples. |

### 4.1 Landing page
Header/professional sidebar with atom-inspired logo, product name, demo warning banner (persist on all pages). Headline: “Understand the culture behind nuclear safety.” Subtitle: “Listen to the workforce, identify emerging patterns, and agree targeted improvements.” Primary CTA Start the demo survey; secondary Explore results. Three-step process: Invite & listen; understand patterns; act and reassess. Outputs: example radar, strengths and AFIs, cohort comparisons. Confidentiality and limitations; source links. No vendor or regulator logos.

### 4.2 Dashboard / summary
Desktop: 236 px sidebar; max content ~1440 px, 28 px gutters; header title and date range, campaign selector. Demographic filters collapsible on mobile, active pills and Reset, status announcement with cohort count. Filter semantics AND between fields, single-select each v1, All = unrestricted; changing filters recalculates all displays and findings from same server-side aggregate function. Optional compare to whole campaign (safe in demo; private only approved reference and complementary disclosure controls). For subgroup, do not show overall response rate unless registered subgroup population is available and privacy-approved. Label “Completed responses in selection” and valid answers; no fabricated rates.

KPI cards: completed responses, favourable answers, strengths count, concerns count (count of reportable dimensions, not individuals). Radar (0–100%, nine equally spaced axes; selected vs all responses, tooltip with favourable %, n valid / respondents) and horizontal stacked Likert bars (unfavourable/neutral/favourable). Show legend, fixed axis, N/A separately. Stacked bars display distributions, not only means. Under charts include dimension-level evidence rows, group/dept comparison (eligible cohorts only), and question table with Q ID, statement, trait, mean, favourable/neutral/unfavourable, valid respondent n, N/A. Sort by favourable; never rank demographic groups by “best/worst people.” Use accessible tables for charts; no misleading truncated scales. No chart for suppressed cohorts, including no tooltip, counts, or hidden DOM rows that leak excluded values. Results empty states: No responses / Not enough responses / Insufficient applicable answers / Data temporarily unavailable. Distinguish these states without disclosing protected counts in live mode.

### 4.3 Findings and action flow
Generate candidate dimension findings deterministically using §5; also display item-level flags in the drilldown even if its dimension average is stronger. Provide tabs All, Strengths, Concerns, AFIs, Monitor; text search by dimension and item; apply dashboard filters consistently via URL parameters. Show title, category, evidence (% favourable, % unfavourable, applicable answer count, reportable respondents), scope, sample badge, source mappings, suggested follow-up (not AI-invented causes). Human reviewer can confirm, edit narrative, defer, merge or dismiss with rationale. Include “emerging signal, not verified finding.” Example follow-ups: explore reporting barriers via independent listening sessions; review action closure timeliness and recurrence; reinforce accountability practices. For confirmed AFIs create owner role, action, due date, evidence measure, status (proposed/approved/in progress/verification/closed); verify effectiveness, communicate aggregated outcome, reassess in subsequent campaign. Keep review state keyed by campaign/version/cohort/domain; it must not magically migrate to changed cohorts.

### 4.4 Survey
Mobile-first, clear progress and Back/Next; single radio per item, fieldset and legend, desktop 6 options horizontally, compact vertical on phone; prevent advancing unanswered items, focus first unanswered; accessible error message. No auto-selection, optional demographic step, avoid irreversible step before review. Review summary responses and “Submit assessment” confirmation; handle expired link/closed campaign and network retry idempotently. Show final thanks and actual local reporting-channel instructions configured by the organisation, not made-up contacts. Never expose answers from someone else's session. Demo completion: “Thanks — this was a practice survey. Nothing has been added to published demo data.” Do not capture browser details, IPs or personal identifiers in analytics or log payloads. Warn before leaving in-session survey; no persistent browser storage on shared devices in v1.

### 4.5 Invitation workflow
Coordinator sets campaign title, opening/closing dates, eligible workforce count (campaign-level only unless approved cohort counts), invitation and reminder wording. Preview plain link / QR, copy link, copy invitation text. Demo only copy/preview; no real recipients, sending or token generation against live endpoint. Live sharing: coordinator sends general dedicated URL/QR through approved staff communication channels (no individual click/read tracking; optional unassigned single-use random codes distributed independently from employee identities). No login for survey participants. Shared link offers better anonymity but cannot robustly enforce one response per employee: disclose this and use moderation/aggregate integrity checks; pilot decide if approved blind code model is better. For codes hash random tokens; store only validity/expiry/use, never employee email or linkage to survey response. No invite_id column in responses. Atomic consumption on submit without logging or returning linkage. Individual recipient email reminders incompatible with truly anonymous submission unless reminders go to all eligible workers; use general reminders. If using mass distribution, no real email until coordinator reviews and confirms. Suggested copy:

> Subject: Share your experience of nuclear safety culture  
> We invite all eligible staff and contractors to take part in a voluntary nuclear safety culture assessment. Please reflect on the last three months. Responses will be used to understand group-level patterns and guide improvement. The survey is expected to take 8–12 minutes and demographic information is optional. We will share aggregated findings and follow-up actions; small cohorts will not be reported. Please complete it by [date] using [link]. For urgent safety matters, use established reporting arrangements.

## 5. Scoring, aggregation and interpretation

**Unit:** submitted response is one respondent (not number of answers); a respondent contributes at most one rating per question. Keep missing and N/A distinct. Only finalized responses in one question-set version are counted. No imputation. N/A excluded from score numerator and denominator; show N/A share separately. Validate accepted values 1–5 or null, exactly Q01…Q36 unique. Respondent-level measures are internal only.

For each item or dimension, within cohort C:
- eligible valid values V = ratings 1…5 for questions in scope; nValid = count(V); nRespondents = number of distinct respondents who contributed >=1 valid value in that scope. nNA = count explicit null ratings. Display nValid + nRespondents and total cohort count only when allowed.
- Favourable = 100 × count(4 or 5) / nValid. Neutral = 100 × count(3) / nValid. Unfavourable = 100 × count(1 or 2) / nValid. Mean = sum(V)/nValid on 1–5 scale, not the favourable %. N/A share = nNA/(nValid+nNA) × 100.
- For overall KPI, use pooled applicable answers across 36 items (answer-weighted, labelled “Favourable answers”; not percent of staff). For radar, use pooled applicable answers for each 4-item dimension. All dimensions have four questions; uneven N/A changes answer weights. Mean and % are descriptive; no claim of interval-scale measurement. Round only for display (1 decimal), classify on unrounded values. Round bar widths using exact values; display rounding may total 99.9/100.1. Do not compute when nValid=0.
- Response rate = 100 × total finalized unique submissions / known eligible population from same campaign and scope; otherwise display em dash. Demo whole = 384 / 500 = 76.8%; no cohort-level eligible counts in fixture. Shared links can't establish unique persons, so in live label “submission coverage estimate” unless eligibility/uniqueness verified.
- Privacy gate: min cohort **10** demo default; distinct applicable contributors >=10 at each reportable item and domain (also preflight all 4 items before reporting domain for v1). Live threshold configurable upward after independent disclosure review; threshold alone does not establish anonymity. If suppressible, no n, counts, scores or statuses from which it can be inferred.
- Flag item if favourable <55% or unfavourable >=25%; displayed separately as concern even with otherwise favourable dimension (for permissible data). If N/A >30%, show a data quality caution, review wording/relevance; consider withholding during review. Do not infer cause.
- **Mutually exclusive illustrative categories** (dimension or item, in this precedence order):
  1. **Concern** if F <55% OR U >=25%.
  2. **Strength** if F >=75% AND U <=15%.
  3. **Candidate AFI** if F <75% OR U >15%.
  4. **Monitor** means no classification possible due to data quality/review hold (NOT a suppressed score); do not show protected details. By these numerical cutoffs, all sufficient scores classify as Concern, Strength or AFI; use Monitor as reviewer status or data-quality hold. “No concern flag” does not mean safe.
- No universal norms, targets, statistical significance, or confidence claims. These are exploratory demo cutoffs chosen for coherent UI behaviour; confirm after pilot. A concern can be tracked as an AFI after review. Use contextual evidence before escalating or classifying confirmed findings. Do not use the score as a pass/fail assessment, performance target or incentive.
- Benchmark: all-campaign synthetic baseline; private baseline only same version, timeframe and permitted cohort; external benchmarks not included. Differences in percentage points displayed with n, limitations and descriptive only; no inferred cause from demographic differences.

Pseudocode:
```ts
type Score = { nValid: number; nRespondents: number; nNA: number; favourable: number; neutral: number; unfavourable: number; mean: number }
function classify(s: Score) {
  if (s.favourable < 55 || s.unfavourable >= 25) return "concern"
  if (s.favourable >= 75 && s.unfavourable <= 15) return "strength"
  return "afi"
}
// Suppression before classification/serialization. For real campaigns, use approved disclosure-safe cohort release, not ad hoc client-side queries.
```

## 6. Demo sample data

The attached JSON contains 384 wholly synthetic respondents, population 500 and four fictional departments, 8 groups, 16 teams (24 responses each), weighted example demographic categories, and all 36 ratings. It is not from any nuclear site. Scores have modest fictional work-unit effects and latent variation; deliberately lower reporting/problem resolution illustrates interpretation. No demographic effects have been imposed by nationality, gender or age. Scores are reproducible with seed 481904. A few ratings are N/A. No real names, email addresses, dates of birth or site identifiers.

Dataset shape (abridged):
```json
{
  "schemaVersion": 1, "fictional": true,
  "campaign": {"id":"demo-2026","questionSetVersion":"1.0","population":500,"minCohort":10},
  "domains": [{"id":"leadership","name":"Leadership commitment","short":"Leadership"}],
  "questions": [{"id":"Q01","domain":"leadership","text":"...","reverse":false}],
  "taxonomy": {"Operations":{"Control operations":["Control A","Control B"]}},
  "responses": [{"id":"DEMO-0001","campaignId":"demo-2026","source":"demo",
    "department":"Operations","group":"Control operations","team":"Control A",
    "nationality":"UK","age":"30–39","gender":"Woman","role":"Individual contributor",
    "answers":[4,5,3,4,5,4,4,5,4,3,5,4,4,3,4,5,5,4,3,4,4,3,4,5,4,4,3,5,3,4,null,3,2,4,3,2]}]
}
```
Fixture ratings are source of truth, not abridged example. Domain-level expected values (rounded) generated from the fixture:

| Dimension | Favourable | Neutral | Unfavourable | Valid answers | Classification |
|---|---:|---:|---:|---:|---|
| Leadership commitment | 77.2% | 18.0% | 4.7% | 1481 | Strength |
| Personal accountability | 79.2% | 16.8% | 4.0% | 1485 | Strength |
| Questioning attitude | 67.9% | 22.8% | 9.2% | 1485 | Candidate AFI |
| Safety communication | 60.8% | 28.0% | 11.2% | 1476 | Candidate AFI |
| Decisions & work control | 78.6% | 17.0% | 4.4% | 1479 | Strength |
| Respect & just culture | 67.8% | 24.3% | 7.9% | 1480 | Candidate AFI |
| Continuous learning | 60.0% | 28.4% | 11.6% | 1495 | Candidate AFI |
| Problem resolution | 39.6% | 33.0% | 27.4% | 1480 | Concern |
| Speaking up & reporting | 33.4% | 34.5% | 32.1% | 1489 | Concern |

**Removal:** Put fixtures in `data/demo/`. Demo seed is a separate `pnpm seed:demo` command which validates `APP_MODE=demo` and an explicitly allowed demo Supabase project reference. Do not seed through schema migration or default database reset scripts. Use stable demo UUIDs (map fixture IDs), mark source and demo campaign. A targeted `pnpm purge:demo` transaction deletes only demo campaign and cascading response/answer rows with demo flag, checks environment and confirmation, refuses live project. Keep source question catalogue independently (derived from JSON questions/domains, committed as `data/catalogue/v1.json`), so deleting demo rows does not remove questions. In production use a separate private Supabase project and separate Vercel project or isolated environment with distinct URL/key and domain. Never use production snapshot for public preview. Removing fixture files/imports plus resetting demo data is sufficient to remove synthetic records; **switching a public site to live via an environment flag alone is forbidden**. Explicit live deployment gate §10.

## 7. UI implementation details

- Design tokens: canvas #F3F7F6; surface #FFFFFF; deep sidebar #0B2523; text #14342F; muted #617773; borders #DCE8E4; primary teal #087E72; accent mint #2FC4A4; favourable #159C86; neutral #C5D4D0; concern amber #D28D3F / dark text #8F4B16. Use amber/red-brown not as sole cue; pair with text and icons. Ensure WCAG AA contrast with actual components (test); chart fills decorative, labels accessible. Prefer restrained fonts (Geist / sans, tabular numerals).
- shadcn/ui Sidebar, Card, Button, Badge, Select, Sheet, Tabs, Table, Progress, RadioGroup, Form, Alert, Tooltip, Dialog, Separator, Skeleton, Sonner. Use Radix flavour consistently. Lucide icons: Atom, LayoutDashboard, ClipboardList, MailPlus, ChartNoAxesCombined, ShieldCheck, CircleAlert, TrendingUp, ChartRadar, SlidersHorizontal, UsersRound, BookOpen, ArrowRight, CheckCircle2, RefreshCcw.
- ChartContainer using Recharts v3, RadarChart with PolarGrid, PolarAngleAxis, PolarRadiusAxis domain [0,100], two Radar series; use BarChart layout vertical, XAxis type number domain [0,100]; three Bar series same stackId and labelled legend. Dot/bar clicking can open evidence detail; keyboard equivalent.
- Desktop dashboard grid: 4 KPI cards, radar 44% + distributions 56%; bottom findings cards and responsive evidence table; below that comparison and question drilldown. On mobile sidebar Sheet, filter Sheet, cards 2 columns or single, charts stack. Accessible headings, visible keyboard focus, aria-live filter notices, input labels, contrast, reduced motion. No stock images required; radar/linework and restrained technical motif convey purpose rather than implying specific nuclear site.

## 8. Architecture, data and security

Next.js server components for data loading, client components for UI state/charts, Route Handlers for POST/GET endpoints. TypeScript strict, Zod for validation, React Hook Form or reducer for survey. Use server-only database adapter. Avoid public packages for authenticated/live data; cache explicit demo aggregates only. Use Node runtime for DB functions. Prefer Supabase Postgres/Auth, SQL migrations; no realtime raw-answer subscriptions.

```text
app/
  layout.tsx page.tsx dashboard/page.tsx findings/page.tsx
  methodology/page.tsx invitations/page.tsx
  survey/[campaignSlug]/page.tsx
  admin/campaigns/page.tsx actions/page.tsx
  api/dashboard/route.ts api/survey/[campaignSlug]/submit/route.ts
  api/admin/campaigns/route.ts api/admin/invitations/route.ts
components/
  shell/{sidebar,header,demo-banner}.tsx
  dashboard/{filter-bar,kpis,radar,likert-bars,comparison,question-table}.tsx
  findings/{finding-card,findings-list,evidence-drawer,action-form}.tsx
  survey/{wizard,intro,demographics,question-section,review,thanks}.tsx
  invitations/{invite-preview,copy-link,qr-preview}.tsx
  ui/ # generated shadcn components
lib/
  catalogue.ts types.ts schema.ts filters.ts scoring.ts suppression.ts findings.ts
  data/{adapter,demo,live}.ts supabase/{server,admin}.ts auth.ts
data/catalogue/v1.json data/demo/nuclear-safety-culture-demo-data.json
supabase/migrations/001_schema.sql 002_permissions.sql 003_submit_rpc.sql
scripts/seed-demo.ts scripts/purge-demo.ts tests/ unit/ e2e/
```

### 8.1 Supabase relational schema

Use UUID PKs unless noted, timestamps UTC server-side, foreign keys, indexes by campaign and category. All campaign data immutable after close except reviewed findings/actions. Survey version frozen once published. No person identifier in response table. Use schemas/revoked Data API access for private tables; all tables in exposed schemas have RLS and grants denied by default; only server-authorised aggregate endpoint returns safe output.

| Table | Key columns / constraints |
|---|---|
| `question_sets` | id, version unique, title, approved_at, frozen boolean |
| `domains` | question_set_id, code, label, ordinal; composite PK |
| `questions` | question_set_id, code Q01…Q36, domain_code, item_text, ordinal, source_refs JSONB, reverse boolean default false; composite FK to domain |
| `campaigns` | id, slug unique, title, question_set_id, mode enum demo/live, status draft/open/closed, opens_at, closes_at, eligible_population nullable check >=0, min_cohort check >=10, published_at nullable |
| `org_units` | campaign_id, id, name, type department/group/team, parent_id nullable; composite campaign ownership and check hierarchy in function |
| `demographic_options` | campaign_id, field enum, code, label, active; unique triple |
| `responses` | id, campaign_id, department_id nullable, group_id nullable, team_id nullable, nationality_code nullable, age_code nullable, gender_code nullable, role_code nullable, source demo/live, submitted_at (restrict exact time internally; avoid displaying), submission_nonce_hash unique per campaign (short-lived retry design); never store email/name/IP/invite token or user auth id |
| `answers` | response_id, campaign_id, question_set_id, question_code, rating smallint nullable (CHECK rating BETWEEN 1 AND 5 OR rating IS NULL), PK(response_id,question_code); enforce matching campaign and question version via composite constraints; null N/A |
| `invitation_codes` (optional) | campaign_id, token_hash unique, expires_at, used boolean; no employee ID, email, response ID or fine timestamp |
| `publication_cohorts` | campaign_id, cohort_key, validated scope JSONB, status reviewed/published; immutable aggregated release snapshot (or separate aggregates table) |
| `findings` | campaign_id, question_set_id, cohort_key, domain_code / question_code, classification, evidence snapshot, review_status, narrative, reviewed_at, reviewer role/ID (admin only) |
| `actions` | finding_id, owner_role / authorised assignee, action_text, due_at, status, measure, verification_note, created_by |
| `memberships` | auth_user_id, organisation/campaign scope, role (coordinator/analyst/manager), active; enforce server checks and RLS for authenticated staff |
| `admin_audit` | admin actor ID, action, campaign_id, time, non-sensitive metadata; never survey submissions/token/answer data |

Question IDs and all 36 ordered answers must be present. API verifies campaign open, question-set version and allowed categorical IDs, valid hierarchy, required acknowledgements, input size, all unique question codes, rate-limiting, origin/CSRF appropriate to route, no free-form notes. Do not silently accept unrecognised fields. In transaction insert response + 36 answers + optional atomically mark unassigned code used. Roll back on any failure, enforce status/date and idempotency at database boundary. Retry nonce is random and independent of invite/identity; dedupe exact retries only, do not claim shared-link uniqueness. For blind codes, a reused code fails unless retry nonce transaction already recorded; without code-response link validate before insert then consume; protect from concurrency with row lock. Never provide a token-specific result view.

### 8.2 API contract

| Endpoint | Request | Server result |
|---|---|---|
| GET `/api/dashboard?campaign=demo-2026&department=Operations&...` | schema validates 7 optional categorical params; AND | Mode, frozen version, release/suppression note, permitted filter options, cohort n when safe, KPIs, domainScores, itemScores, comparison rows, findings; no raw rows or identifiers in live mode. |
| POST `/api/survey/[slug]/submit` | questionSetVersion, demographics object, answers array of 36 {questionId,rating}, nonce, optional code | demo: return practice-only success without any DB write; live: 201 generic receipt after transaction; repeat idempotent receipt; safe errors 400/409/410/429/503. Do not log body. |
| POST `/api/admin/campaigns` | authenticated authorised coordinator, validated campaign config | created campaign or clear validation error. Disabled in demo. |
| POST `/api/admin/invitations` | live authorised, selector/expiry; optional create unassigned codes | one-time code display; no emission from demo, no identities in code table. |
| PATCH `/api/admin/findings/[id]` | reviewer status, narrative, action fields | verified permission + audit metadata; disabled demo or local mock only. |

Use a shared filter schema and one aggregate service so findings/export and chart counts cannot disagree. Response type for withheld metrics: `{status:"withheld",reason:"privacy_or_insufficient_data"}`, no underlying numeric fields. URL filter values IDs (labels in UI), avoid sharing sensitive live URLs externally. Handle loading/empty/error with proper UI. No sensitive data in response debug or client cache.

### 8.3 Public demo vs real deployment

**Public anonymous demo**: anyone can open landing/dashboard/invitations preview/methodology and take a practice survey with no account. App uses preloaded fixture for offline fallback, or read-only server-side aggregation of demo-only Supabase project seeded with same fixture. Demo does not persist survey inputs, create accounts, send invitations, or write production data. Never allow caller-controlled mode or campaign IDs to reach live adapter; allowlist demo slug. Do not send practice answers to analytics. Show permanent “Synthetic demo — no real staff data” banner. If deployed from fixtures only, label fixture mode; for full demo target configure isolated Supabase seed.

**Private live**: separate project, access-controlled authenticated administrator/analyst/dashboard routes, no publicly accessible real aggregates. Staff respond without logging in via a controlled shared URL or blind code. Server code checks membership and approved aggregate scope per request, not merely client UI. Auth for coordinators/managers only; staff anonymity independent of auth. Survey response route anonymous but limited validation, abuse controls, campaign expiry and no result access. Production security/privacy review gates activation.

**Small-cell and inference protection**: demo supports all facet intersections with n≥10 suppression plus item threshold for illustrative purposes. Live unrestricted repeated cross-filter queries enable differencing even with minimum cohort size. Release predefined, mutually disjoint groupings / reviewed intersections only, with minimum distinct valid respondents for items, verify complementary suppression across totals/siblings/baseline and repeated releases; when a protected remainder could be inferred, suppress another cell, omit total or coarsen categories. Deny unapproved filter combinations server-side, including combinations of sensitive attributes, and suppress exact protected count/denominator, sorting, export, comparison, tooltips and API metadata. Consider disclosure risk from cross-wave changes or collusion. Do not equate nationality with culture strength. No raw export to managers. Any exceptional access to row-level study data restricted to approved independent data steward under formal process, not shipped to client. Have data protection and workforce consultation review, documented purpose, minimization, retention/deletion, hosting region and incident response arrangements before collection; do not promise legally guaranteed anonymity. No tracking scripts on survey; configure hosting logs to minimise request details and redact body, codes and addresses; manage backups. Anonymity depends on actual collection/disclosure arrangements.

### 8.4 Permissions / migrations

Enable RLS and revoke anonymous/authenticated direct access on all response/answer/code/publication/admin tables. Use no raw public views. Default deny. Grant only required narrow access to private admin functions or server database adapter after checking roles; server-only Supabase secret bypasses RLS, so mandatory scope checks and dedicated minimal projection. Safer preference for dedicated least-privileged DB roles or narrowly scoped RPCs. For SECURITY DEFINER functions use explicit `search_path = ''` and qualified schema names, revoke execute from PUBLIC/anon/authenticated unless required; restrict server invocation, validate parameters, test grants and RLS separately. No secret variables prefixed NEXT_PUBLIC_. Never rely on unguessable URLs alone for coordinator access. Use logged admin operations, avoid logging staff responses, configure CSP/HSTS as supported, CSRF, rate limits. Keep dependency audit and backups/restore test. Set retention/deletion per approved governance, not hard-coded perpetual storage.

## 9. Development in VS Code with Codex

Install current supported Node LTS / pnpm, Git, VS Code + Codex, optionally Docker for local Supabase. Commands are starting points; verify installed versions and use one package manager lockfile.
```sh
pnpm create next-app@latest nuclear-safety-culture --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
cd nuclear-safety-culture
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add sidebar card button badge select sheet tabs table progress radio-group form alert tooltip dialog separator skeleton sonner chart
pnpm add lucide-react recharts @supabase/supabase-js @supabase/ssr zod react-hook-form @hookform/resolvers qrcode
pnpm add -D vitest @playwright/test supabase tsx @types/qrcode
pnpm exec supabase init
pnpm exec supabase start
# create migrations first; local only:
pnpm exec supabase db reset
# install catalogue + fixture and add seed:demo script before running:
pnpm seed:demo
pnpm dev
```
If CLI prompts for choices, choose TypeScript, App Router, Tailwind, Radix shadcn and agreed alias. Adapt directory tree to chosen src/ root. Pin dependencies lockfile after installing; verify Recharts v3 generated chart compatibility. Use Next.js framework default supported React version. Add package scripts: lint (eslint .), typecheck (tsc --noEmit), test (vitest run), test:e2e (playwright test), build (next build), seed:demo and purge:demo.

```dotenv
# .env.example -- no secret values committed
APP_MODE=demo
DATA_BACKEND=fixture
NEXT_PUBLIC_APP_NAME="Nuclear Safety Culture"
APP_BASE_URL=http://localhost:3000
SUPABASE_URL=
SUPABASE_SECRET_KEY=
# optional browser/Auth use in protected live project only; publishable key is not a secret
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
DEMO_SUPABASE_PROJECT_REF=
LIVE_DEPLOYMENT_APPROVED=false
```
Run mode checks server-side at boot and in adapters; default demo/fixture, fail closed on inconsistent config. Demo fixture fallback only if explicitly configured, not automatic masking of database errors. Never build live app with demo anonymous dashboard route enabled. Secrets server-only using `import 'server-only'`. Follow current auth cookie/SSR guidance from Supabase; keep admin sign-in separate from staff survey.

Development phases:
1. Scaffold shell and static responsive landing/methodology; typed catalogue from JSON. Implement filters and scoring pure functions, unit tests with fixed seed.
2. Build fixture dashboard, radar, Likert, cohort comparison, findings and question table; verify visual-reference counts with fixture. All dashboard routes anonymous demo.
3. Implement survey wizard, preview invite and QR, local demo thanks; test no practice submission persisted.
4. Write SQL migrations and guarded seed/purge; adapter interface with fixture and server-side Supabase demo aggregate implementations; compare results.
5. Add Vercel demo configuration; public no auth or deployment protection (check access as signed-out).
6. Private mode only after consultation: auth role checks, publication cohorts, transactional survey endpoint, action workflow, privacy review, independent tests.

### 9.1 Verification references
- [Next.js App Router](https://nextjs.org/docs/app), [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components), [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers)
- [shadcn chart (Radix)](https://ui.shadcn.com/docs/components/radix/chart)
- [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys), [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Vercel environment variables](https://vercel.com/docs/environment-variables), [deployment environments](https://vercel.com/docs/deployments/environments)

## 10. Vercel + Supabase deployment runbook

1. Push a repository to Git provider; no secrets. Set up a **dedicated demo Supabase project** with dummy data only. Choose appropriate region, create migrations locally, test, link to exact demo project ref and push migrations after confirming target. Set demo env values securely, run guarded seed, verify 384 responses and 36 questions. Run database permission tests. No live connections in demo Vercel project.
2. Import repo in Vercel (Next.js auto detection). Root points to app; configure development/preview/production envs distinctly. For public demo production set APP_MODE=demo, DATA_BACKEND=supabase, SUPABASE_URL/SECRET_KEY for dedicated demo, allowlisted demo ref and APP_BASE_URL to chosen Vercel URL. No need for auth key if never used by client. Redeploy after updating env. Use Vercel project settings for deployment protection: ensure intended public production URL is actually accessible in signed-out browser; no preview protection bypass secret in URL. Avoid real email integrations.
3. Verify with unauthenticated browser and mobile: landing, dashboard, filters, empty/suppressed state, question completion, thanks, copy invite link, QR target, fixture/database parity. Submit malicious requests (invalid campaign, unknown IDs, staff data) and direct Supabase anonymous query: no unauthorized rows, no writes; demo POST practice-only. Confirm no secrets in bundles. Public demo URL supplied after actual deploy by project owner.
4. To remove synthetic responses, run guarded purge in demo project only; verify empty states and count=0 on demo adapter, optionally reseed. Live deployment is independent: create clean Supabase and Vercel projects, private access and reviewed cohort release. Do not route demo traffic to live. Set LIVE_DEPLOYMENT_APPROVED only after documented stakeholder/security/privacy/validation approval; enforce project allowlists and no public aggregate routes. Pilot on a controlled eligible population; no invented industry benchmarks. 
5. Operations: maintain schema migrations, check survey state, versioning, access scopes, audit logs, backups, retention controls, incident response, regular reassessment with comparable versions.

The HTML reference is not a Next.js codebase or live deployment; this runbook is the implementation/deployment target. Project/account credentials and deployment permissions are required to execute it.

## 11. Acceptance and test matrix

- Catalogue: exactly 36 unique IDs, 9 domains, 4 each; 10 INPO/WANO traits mapped, no external NISCI questions copied; matching schema version throughout. Frozen version.
- Scoring: test [1,2,3,4,5,null] → nValid 5, mean 3, F=40%, N=20%, U=40%, concern. F=75/U=15 strength; F=55/U=24.99 AFI; U=25 concern regardless of F; N/A excluded; all null withheld; precision unaffected by rounding. Fixture total 384, campaign rate 76.8%, verify rows and printed table against score function.
- Filter AND: Operations (96), each group (48), team (24) before other dimensions; changing parent clears child; UI filters all charts, findings and evidence; reset restores 384. Small n=9 withheld, n=10 only if all item thresholds and privacy rules pass; no protected numeric metadata.
- Synthetic demo: no login; all tabs and routes work; sample survey no DB writes and same dashboard after submission; no real invite send; link correct; missing/invalid slug fails; no hidden admin shortcuts. Empty after guarded purge; reseed restores same results.
- Production: direct anon select/insert/update/delete on raw tables denied, manager scoped to reviewed aggregates only, invalid filter intersections denied, complementary disclosure tests and cross-wave review; no exact withheld counts through CSV, baseline, API or client. No secret exposed. Auth/session expiry and CSRF verified. No logs of answers, demographics or invitation tokens.
- Survey: voluntary exit, optional demographics, all 36 required responses or N/A, keyboard-only use, review edits, progress, back/forward, mobile, premature/closed/expired campaign handling; transaction atomic, code concurrency and nonce retry tests, successful submission never reveals answers.
- Quality: headings semantic, charts accessible table alternative, responsive at 360/768/1440 px, focus/error state, WCAG AA manual/automated checks, no horizontal scrolling at 360, full source links and qualification. Test loading/empty/error and no fake metrics.
- Findings: rule and human review distinct, evidence tied to current selection, concern item visible even if dimension stronger, actions require review, scope/version keys. Do not imply cause, approval, compliance, or safety assurance.
- Delivery: run `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e`, `pnpm build`. Record actual results in repo README. Do not assert deployments/tests that haven't run.

## 12. Open decisions to resolve with commissioning organisation

The application name is Nuclear Safety Culture. Visual style and 9-domain model are proposed. Agree survey scope and language; workforce taxonomy and role/contractor split; need for nationality/gender/age and appropriate categories; thresholds and publication policy; internal reporting route; baseline timing and survey recurrence; whether to use ONR NISCI directly (rather than a novel questionnaire), controlled guidance and validation; response confidentiality and governance owners; permission roles, exact eligible population, invite mode and reminder process, region/retention, Vercel domain/project and Supabase credentials. Confirm whether longitudinal comparison should be enabled. For operational use, maintain a separate controlled action process and communicate the results and what will change back to staff.
