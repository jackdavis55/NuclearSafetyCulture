import {campaign} from '@/lib/catalogue';
import {demoBackend} from '@/lib/data';
import {submission} from '@/lib/validation';
export async function POST(request: Request,{params}:{params:Promise<{campaignSlug:string}>}) {
  if ((await params).campaignSlug !== campaign.id) return Response.json({error:'Campaign unavailable'},{status:404});
  try { demoBackend(); } catch { return Response.json({error:'Practice survey unavailable'},{status:503}); }
  const origin = request.headers.get('origin');
  if (origin && origin !== (process.env.APP_BASE_URL ? new URL(process.env.APP_BASE_URL).origin : new URL(request.url).origin)) {
    return Response.json({error:'Invalid origin'},{status:403});
  }
  try {
    if (!request.body) return Response.json({error:'Invalid practice submission'},{status:400});
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let text = '', bytes = 0;
    while (true) {
      const {value,done} = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 16384) {
        await reader.cancel();
        return Response.json({error:'Submission exceeds size limit'},{status:413});
      }
      text += decoder.decode(value,{stream:true});
    }
    const result = submission.safeParse(JSON.parse(text+decoder.decode()));
    if (result.success) return Response.json({status:'practice_only'},{headers:{'Cache-Control':'no-store'}});
  } catch {
    return Response.json({error:'Invalid practice submission'},{status:400});
  }
  return Response.json({error:'Invalid practice submission'},{status:400});
}
