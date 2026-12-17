"""Generate deterministic, entirely fictional survey records. Standard Python only."""
import json, random, pathlib
from datetime import date, timedelta
ROOT=pathlib.Path(__file__).resolve().parent
rng=random.Random(481904)
domains=[
("leadership","Leadership commitment","Leadership","LA","Leadership safety values and actions","Senior leadership; line management","3.1; 3.2","Senior leaders; line management",[
("Senior leaders demonstrate through their decisions that nuclear safety takes priority over delivery pressures.","LA; DM","Senior leadership – consistency"),
("Senior leaders explain the nuclear safety implications of major organisational decisions.","LA; CO","Senior leadership – communication"),
("My immediate manager acts consistently with the nuclear safety expectations they set.","LA","Line management – consistency"),
("My immediate manager makes time to understand nuclear safety challenges faced by our team.","LA; WE","Line management – openness")]),
("accountability","Personal accountability","Accountability","PA","Personal accountability","Accountability; immersion","3.2; 3.3","Personal ownership",[
("People in my team understand their personal responsibilities for nuclear safety.","PA","Accountability – presence"),
("People in my team take ownership of safety-related commitments until they are fulfilled.","PA","Accountability – presence"),
("I understand how my own work contributes to nuclear safety, even when its effects are indirect.","PA","Immersion – engaged"),
("People in my team take action when they notice work falling below agreed safety standards.","PA; PI","Accountability – presence")]),
("challenge","Questioning attitude","Challenge","QA","Questioning attitude","Challenge","3.3","Questioning attitude",[
("People in my team challenge assumptions when the evidence is uncertain.","QA","Challenge – questioning attitude"),
("People pause work or decisions when safety conditions are unclear.","QA; DM","Challenge – questioning attitude"),
("Small deviations from expected conditions are treated as possible warning signs.","QA; PI","Challenge – sensitivity to weak signals"),
("Constructive challenge is welcomed regardless of the person's seniority.","QA; WE","Challenge – questioning attitude")]),
("communication","Safety communication","Communication","CO","Effective safety communication","Senior leadership; line management; immersion","3.3","Communication",[
("People receive the safety information they need before starting their work.","CO; WP","Line management – communication"),
("Safety-relevant information is passed reliably between teams and work groups.","CO; PA","Line management – communication"),
("Managers explain why important safety requirements apply, rather than just what must be done.","CO","Reporting – informed compliance"),
("I receive clear information about significant lessons that affect my work.","CO; CL","Immersion – engaged")]),
("decisions","Decisions & work control","Work control","DM; WP","Work processes (DM in NUREG-2165 common language)","Challenge; line management; reporting","3.2; 3.3","Rigorous and prudent approach",[
("When delivery objectives conflict with nuclear safety requirements, safety requirements determine the outcome.","DM; LA","Line management – consistency"),
("Decisions affecting nuclear safety account for uncertainty before work proceeds.","DM; QA","Challenge – sensitivity to weak signals"),
("Work is planned with sufficient time and resources to meet nuclear safety requirements.","WP; LA","Line management – consistency"),
("People follow approved work controls rather than relying on informal shortcuts.","WP; PA","Reporting – informed compliance")]),
("respect","Respect & just culture","Respect","WE; PA","Respectful work environment; personal accountability","Immersion; accountability","3.2; 3.3","Fair environment and engagement",[
("People in my team are treated with respect regardless of role or background.","WE","Immersion – feeling valued"),
("When mistakes occur, managers seek to understand the circumstances before assigning individual responsibility.","WE; PI","Accountability – just culture"),
("People who contribute to improving nuclear safety feel that their input is valued.","WE; LA","Immersion – feeling valued"),
("Relevant staff are actively involved in improving the safety of their work.","WE; WP","Immersion – engaged")]),
("learning","Continuous learning","Learning","CL","Continuous learning","Immersion; challenge","3.2; 3.3","Competence and learning",[
("Training prepares me for the nuclear safety responsibilities of my role.","CL; LA","Immersion – engaged"),
("Our team uses relevant experience from other organisations to improve its work.","CL","Challenge – sensitivity to weak signals"),
("People discuss near misses to understand what can be learned from them.","CL; PI","Challenge – sensitivity to weak signals"),
("Lessons from past events are incorporated into everyday working practices.","CL; WP","Immersion – engaged")]),
("resolution","Problem resolution","Resolution","PI","Problem identification and resolution","Reporting; accountability; challenge","3.2","Review and corrective action",[
("Potential nuclear safety problems are recorded even when they have not yet caused harm.","PI; QA","Challenge – sensitivity to weak signals"),
("Safety-related problems are investigated to understand their underlying causes.","PI","Accountability – just culture"),
("Corrective actions are completed within timescales that reflect their safety significance.","PI","Accountability – presence"),
("The effectiveness of safety-related corrective actions is checked after implementation.","PI; CL","Reporting – confidence")]),
("speaking","Speaking up & reporting","Speak up","RC","Environment for raising concerns","Reporting","3.2; 3.3","Openness to concerns",[
("I can raise a nuclear safety concern without fearing unfair consequences.","RC","Reporting – feeling safe"),
("I know which reporting route to use if raising a concern through my management chain is uncomfortable.","RC","Reporting – informed compliance"),
("People who raise nuclear safety concerns are taken seriously.","RC; WE","Reporting – confidence"),
("I trust that nuclear safety concerns will receive an appropriate response.","RC; PI","Reporting – confidence")])
]
questions=[]; traits=[]
for key,name,short,code,inpo,onr,insag,concept,items in domains:
    traits.append(dict(id=key,name=name,short=short,inpoWano=code,nrc=inpo,onr=onr,insagSection=insag,concept=concept))
    for statement,cross,onrattr in items:
        questions.append(dict(id=f'Q{len(questions)+1:02}',domain=key,text=statement,traitRefs=cross,onrAttribute=onrattr,insagSection=insag,reverse=False))
taxonomy={
"Operations":{"Control operations":["Control A","Control B"],"Field operations":["Field A","Field B"]},
"Engineering":{"Design engineering":["Design A","Design B"],"Plant engineering":["Plant A","Plant B"]},
"Maintenance":{"Mechanical":["Mechanical A","Mechanical B"],"Electrical & I&C":["Electrical A","Electrical B"]},
"Safety & Assurance":{"Nuclear safety":["Safety A","Safety B"],"Independent assurance":["Assurance A","Assurance B"]}
}
demographics={
"nationality":["UK","Irish","French","Indian","Other / multiple","Prefer not to say"],
"age":["18–29","30–39","40–49","50–59","60+","Prefer not to say"],
"gender":["Woman","Man","Non-binary / self-described","Prefer not to say"],
"role":["Individual contributor","Supervisor / team lead","Manager","Contractor","Prefer not to say"],
}
base=[4.22,4.38,3.93,3.79,4.30,3.94,3.72,3.33,3.24]
dept_offsets={"Operations":[.08,.1,.12,.1,.1,0,.05,-.12,-.22],"Engineering":[.09,0,.15,0,.1,.12,.12,-.03,.12],"Maintenance":[-.25,-.05,-.14,-.12,-.22,-.18,-.1,-.18,-.35],"Safety & Assurance":[.19,.06,.17,.1,.12,.13,.19,.18,.27]}
rows=[]
for dept,groups in taxonomy.items():
    for group,teams in groups.items():
        for team in teams:
            for i in range(24):
                d={k:rng.choices(vals, weights={"nationality":[50,9,8,12,15,6],"age":[15,26,26,21,9,3],"gender":[30,60,4,6],"role":[60,16,12,9,3]}[k])[0] for k,vals in demographics.items()}
                latent=rng.gauss(0,.38)
                ratings=[]
                for ix in range(36):
                    j=ix//4
                    center=base[j]+dept_offsets[dept][j]+latent+(.15 if i%5==0 and j==0 else 0)
                    # no demographic-based assumptions or scoring biases; only fictional work-unit effects
                    if ix in [30,32,35]: center-=.25
                    value=None if rng.random()<.035 else max(1,min(5,round(rng.gauss(center,1.02))))
                    ratings.append(value)
                rows.append(dict(id=f'DEMO-{len(rows)+1:04}',campaignId='demo-2026',source='demo',department=dept,group=group,team=team,**d,answers=ratings))
data={
"schemaVersion":1,"fictional":True,
"campaign":{"id":"demo-2026","title":"Safety Culture Pulse 2026","questionSetVersion":"1.0","status":"closed","population":500,"startDate":"2026-11-02","endDate":"2026-11-30","minCohort":10},
"scale":{"1":"Strongly disagree","2":"Disagree","3":"Neither agree nor disagree","4":"Agree","5":"Strongly agree","null":"Not applicable / unable to judge"},
"domains":traits,"questions":questions,"taxonomy":taxonomy,"demographics":demographics,"responses":rows
}
(ROOT/"nuclear-safety-culture-demo-data.json").write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n")
assert len(rows)==384 and len(questions)==36 and all(len(r["answers"])==36 for r in rows)
for domain in traits:
    inds=[i for i,q in enumerate(questions) if q["domain"]==domain["id"]]
    vals=[r["answers"][i] for r in rows for i in inds if r["answers"][i] is not None]
    print(domain["name"],round(100*sum(v>=4 for v in vals)/len(vals),1),round(100*sum(v<=2 for v in vals)/len(vals),1))
