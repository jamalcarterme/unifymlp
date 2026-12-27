'use client';
import { motion, MotionConfig } from 'framer-motion';
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <MotionConfig reducedMotion="user"><motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, delay }}>{children}</motion.div></MotionConfig>;
}
export function Equalizer() {
  return <div aria-hidden className="mt-10 flex h-16 items-end gap-1.5">{Array.from({ length: 24 }, (_, i) => <span key={i} className="eq h-full w-2 rounded-full bg-gold" style={{ animationDelay: `${-(i % 7) * 0.17}s` }} />)}</div>;
}
