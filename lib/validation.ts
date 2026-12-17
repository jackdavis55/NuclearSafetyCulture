import {z} from 'zod';
import {campaign, fields, options, questions} from './catalogue';

const filters = z.strictObject(Object.fromEntries(fields.map(field=>[field,z.string().min(1).max(100).optional()]))).superRefine((value,ctx)=>{
  for (const field of fields) {
    const selection = value[field];
    if (selection && !options(field,value).includes(selection)) {
      ctx.addIssue({code:'custom',path:[field],message:'Unrecognised selection'});
    }
  }
});
export function parseFilters(entries: Record<string,string|string[]|undefined>) {
  const {campaign: slug,...rest} = entries;
  if (slug !== undefined && slug !== campaign.id) return null;
  const result = filters.safeParse(rest);
  return result.success ? result.data : null;
}
export const submission = z.strictObject({
  questionSetVersion:z.literal(campaign.questionSetVersion),
  acknowledged:z.literal(true),
  nonce:z.uuid(),
  demographics:filters,
  answers:z.array(z.strictObject({
    questionId:z.enum(questions.map(question=>question.id)),
    rating:z.number().int().min(1).max(5).nullable(),
  })).length(questions.length).refine(answers=>new Set(answers.map(answer=>answer.questionId)).size === questions.length),
});
