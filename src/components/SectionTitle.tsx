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
  align = 'left',
  className,
  light = false,
}: SectionTitleProps) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <div className={cn(alignClasses[align], className)}>
      {subtitle && (
        <p
          className={cn(
            'mb-2.5 text-sm font-medium',
            light ? 'text-[#e2cda1]' : 'text-[#244634]'
          )}
        >
          {subtitle}
        </p>
      )}

      <h2
        className={cn(
          'serif-title text-2xl sm:text-3xl lg:text-[2.125rem]',
          light ? 'text-white' : 'text-[#1c241e]'
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            'mt-3.5 max-w-2xl text-[15px] leading-7 sm:text-base sm:leading-8',
            align === 'center' && 'mx-auto',
            light ? 'text-white/80' : 'text-[#586159]'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
