import './globals.css';
export const metadata = { title: 'UNIFY MLP', description: 'Where Learning Meets Music.' };
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800;900&display=swap" rel="stylesheet" /></head><body>{children}</body></html>;
}
