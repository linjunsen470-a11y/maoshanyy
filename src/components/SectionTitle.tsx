import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  light?: boolean;
}

export function SectionTitle({
  title,
  subtitle,
  description,
  align = 'center',
  className,
  light = false,
}: SectionTitleProps) {
  const { ref, isVisible } = useScrollAnimation();

  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-700',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6',
        alignClasses[align],
        className
      )}
    >
      {subtitle ? (
        <span
          className={cn(
            'mb-4 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.34em]',
            light ? 'text-white/70' : 'text-[#7a6442]'
          )}
        >
          <span className={cn('h-px w-10', light ? 'bg-white/30' : 'bg-[#c9a962]')} />
          {subtitle}
        </span>
      ) : (
        <span className={cn('mb-4 inline-flex h-px w-14', light ? 'bg-white/30' : 'bg-[#c9a962]')} />
      )}

      <h2
        className={cn(
          'serif-title text-3xl lg:text-5xl',
          light ? 'text-white' : 'text-[#1b231c]'
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            'mt-5 max-w-2xl text-base leading-8 lg:text-lg',
            align === 'center' && 'mx-auto',
            light ? 'text-white/80' : 'text-[#5f6257]'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
