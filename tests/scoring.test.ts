import {describe,expect,it} from 'vitest';
import fixture from '../data/demo/nuclear-safety-culture-demo-data.json';
import {aggregate,classify,score,type Response} from '@/lib/scoring';
import {changeFilter,domains,questions} from '@/lib/catalogue';
import {parseFilters,submission} from '@/lib/validation';

const rows = fixture.responses as Response[];
describe('catalogue and scoring',()=>{
  it('preserves the original question set',()=>{
    expect(new Set(questions.map(item=>item.id)).size).toBe(36);
    expect(domains.map(domain=>questions.filter(item=>item.domain===domain.id).length)).toEqual(Array(9).fill(4));
    expect(new Set(questions.flatMap(item=>item.traitRefs.split('; '))).size).toBe(10);
  });
  it('excludes N/A and uses the stated thresholds without rounding',()=>{
    const testRow:Response = {...rows[0],answers:[1,2,3,4,5,null]};
    expect(score([testRow],[0,1,2,3,4,5],1)).toMatchObject({nValid:5,nNA:1,nRespondents:1,mean:3,favourable:40,neutral:20,unfavourable:40});
    expect(classify({favourable:75,unfavourable:15})).toBe('strength');
    expect(classify({favourable:55,unfavourable:24.99})).toBe('afi');
    expect(classify({favourable:81,unfavourable:25})).toBe('concern');
    expect(classify({favourable:54.999,unfavourable:0})).toBe('concern');
    expect(score([testRow],[5],1)).toEqual({status:'withheld',reason:'privacy_or_insufficient_data'});
  });
  it('computes the reference dashboard from the supplied fixture',()=>{
    const result = aggregate(rows,{});
    expect(result.cohortCount).toBe(384);
    expect(result.responseRate).toBe(76.8);
    expect(result.overall).toMatchObject({nValid:13350});
    expect(result.domainScores.map(domain=>domain.metric.status==='reported'&&domain.metric.favourable.toFixed(1))).toEqual(
      ['77.2','79.2','67.9','60.8','78.6','67.8','60.0','39.6','33.4']);
    expect(result.domainScores.filter(domain=>domain.category==='strength')).toHaveLength(3);
    expect(result.domainScores.filter(domain=>domain.category==='concern')).toHaveLength(2);
    expect(JSON.stringify(result)).not.toContain('DEMO-0001');
  });
  it('intersects filters, resets descendants and withholds small samples',()=>{
    expect(aggregate(rows,{department:'Operations'}).cohortCount).toBe(96);
    expect(aggregate(rows,{department:'Operations',group:'Control operations'}).cohortCount).toBe(48);
    const team = {department:'Operations',group:'Control operations',team:'Control A'};
    expect(aggregate(rows,team).cohortCount).toBe(24);
    expect(aggregate(rows,team).responseRate).toBeNull();
    expect(aggregate(rows,{...team,age:'60+'}).cohortCount).toBeNull();
    expect(changeFilter(team,'department','Engineering')).toEqual({department:'Engineering'});
    const small = aggregate(rows.slice(0,9),{});
    expect(small.overall).toEqual({status:'withheld',reason:'privacy_or_insufficient_data'});
    expect(small.cohortCount).toBeNull();
    expect(small.baseline).toEqual([]);
    expect(small.comparisons).toEqual([]);
    const ten = rows.slice(0,10).map(row=>({...row,answers:row.answers.map(()=>4 as const)}));
    expect(aggregate(ten,{}).domainScores[0].metric).toMatchObject({nRespondents:10});
    const partial = ten.map((row,index)=>({...row,answers:row.answers.map((rating,q)=>index===0&&q===0?null:rating)}));
    expect(aggregate(partial,{}).domainScores[0].metric.status).toBe('withheld');
  });
});
describe('request validation',()=>{
  it('checks query parameters and the approved hierarchy',()=>{
    expect(parseFilters({campaign:'demo-2026',department:'Operations'})).toEqual({department:'Operations'});
    expect(parseFilters({team:'Control A'})).toBeNull();
    expect(parseFilters({department:['Operations','Maintenance']})).toBeNull();
    expect(parseFilters({campaign:'other'})).toBeNull();
    expect(parseFilters({unknown:'x'})).toBeNull();
  });
  it('requires distinct complete responses and rejects extra fields',()=>{
    const answers = questions.map(question=>({questionId:question.id,rating:null}));
    const input = {questionSetVersion:'1.0',acknowledged:true,nonce:'48190400-2026-4000-8000-000000000001',demographics:{},answers};
    expect(submission.safeParse(input).success).toBe(true);
    expect(submission.safeParse({...input,email:'unknown@example.test'}).success).toBe(false);
    expect(submission.safeParse({...input,answers:[...answers.slice(1),answers[1]]}).success).toBe(false);
  });
});
