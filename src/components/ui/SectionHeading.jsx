import { cn } from '../../utils/helpers';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left', action, light = false }) {
  return (
    <div
      className={cn(
        'mb-10 flex flex-col gap-4 md:mb-12',
        align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
      )}
    >
      <div className={cn(align === 'center' && 'max-w-2xl')}>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className={cn('text-4xl font-semibold leading-tight md:text-5xl text-balance', light ? 'text-white' : 'text-ink-900')}>
          {title}
        </h2>
        {subtitle && <p className={cn('mt-3 max-w-xl text-base', light ? 'text-ink-200' : 'text-ink-500', align === 'center' && 'mx-auto')}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
