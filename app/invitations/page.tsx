import type {Metadata} from 'next';
import QRCode from 'qrcode';
import {headers} from 'next/headers';
import {campaign} from '@/lib/catalogue';
import {PageHeader} from '@/components/page-header';
import {InvitationPreview} from '@/components/invite-preview';

export const metadata:Metadata = {title:'Invitations'};
export default async function Invitations() {
  const requestHeaders = await headers();
  const host = requestHeaders.get('host') ?? 'localhost:3000';
  const scheme = process.env.VERCEL ? 'https' : 'http';
  const url = new URL('/survey/'+campaign.id,process.env.APP_BASE_URL ?? `${scheme}://${host}`).href;
  const qr = await QRCode.toDataURL(url,{width:192,margin:2,color:{dark:'#14342f',light:'#ffffff'}});
  return <><PageHeader title="Invitations" description="Preview invitation and reminder wording for the fictional campaign. Emails are preview-only." campaign/>
    <InvitationPreview url={url} qr={qr}/>
  </>;
}
