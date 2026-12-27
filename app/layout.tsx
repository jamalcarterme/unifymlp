import './globals.css';
import { SITE } from '@/lib/site';
const description = 'UNIFY MLP turns university lecture notes into educational songs, with quizzes and progress tracking.';
export const metadata = {
  metadataBase: new URL(SITE), title: { default: 'UNIFY MLP | Where Learning Meets Music', template: '%s | UNIFY MLP' }, description,
  keywords: ['music learning platform', 'study songs', 'university students Nigeria', 'revision'], alternates: { canonical: './' },
  openGraph: { type: 'website', siteName: 'UNIFY MLP', locale: 'en_NG', images: ['/og.png'] }, twitter: { card: 'summary_large_image', images: ['/og.png'] },
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#170B66' };
export default function Root({ children }: { children: React.ReactNode }) {
  const ld = { '@context': 'https://schema.org', '@type': 'Organization', name: 'UNIFY MLP', url: SITE, logo: `${SITE}/logo.png`, sameAs: ['https://www.unifymlp.com.ng'] };
  return <html lang="en"><head><link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800;900&display=swap" rel="stylesheet" /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /></head><body>{children}</body></html>;
}
