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
      {subtitle && (
        <span
          className={cn(
            'text-sm font-medium tracking-widest uppercase mb-2 block',
            light ? 'text-white/70' : 'text-[#2D5A45]'
          )}
        >
          {subtitle}
        </span>
      )}
      <h2
        className={cn(
          'text-3xl lg:text-4xl font-semibold',
          light ? 'text-white' : 'text-[#1A1A1A]'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base lg:text-lg max-w-2xl',
            align === 'center' && 'mx-auto',
            light ? 'text-white/80' : 'text-[#6B6B6B]'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
