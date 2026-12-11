import { cn } from '@/lib/utils';

/** The gold roundel that numbers a part everywhere it appears. */
export function PartNumber({ n, solid = true, className }: { n: number; solid?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        'font-part inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] leading-none transition-colors duration-200',
        solid ? 'bg-brand-gold text-brand-navy' : 'border border-rule text-ink-soft',
        className,
      )}
    >
      {String(n).padStart(2, '0')}
    </span>
  );
}
