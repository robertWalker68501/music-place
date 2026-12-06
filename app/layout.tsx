import type { Metadata } from 'next';
import { Public_Sans, DM_Sans } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import Providers from '@/providers/Providers';

const dmSansHeading = DM_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'MusiciansPLace',
  description:
    'A place for musicians to hang out, share ideas, form new bands, share music and interact with their fans.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='en'
      className={cn(
        'h-full',
        'antialiased',
        'font-sans',
        publicSans.variable,
        dmSansHeading.variable
      )}
      suppressHydrationWarning
    >
      <body
        className='flex min-h-full flex-col'
        suppressContentEditableWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
