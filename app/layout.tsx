import type {Metadata} from 'next';
import {connection} from 'next/server';
import {Shell} from '@/components/shell';
import {demoBackend} from '@/lib/data';
import './globals.css';
export const metadata: Metadata = {
  title:{default:'Nuclear Safety Culture',template:'%s | Nuclear Safety Culture'},
  description:'Explore group-level patterns in a synthetic nuclear safety culture assessment.',
};
export default async function RootLayout({children}:{children:React.ReactNode}) {
  await connection();
  return <html lang="en-GB"><body><Shell backend={demoBackend()}>{children}</Shell></body></html>;
}
