import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';
import {
  Trees,
  Home,
  HeartPulse,
  BookOpen,
  Leaf,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Trees,
  Home,
  HeartPulse,
  BookOpen,
  Leaf,
};

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  image?: string;
  imageAlt?: string;
  delay?: number;
}

export function FeatureCard({
  title,
  description,
  icon,
  image,
  imageAlt,
  delay = 0,
}: FeatureCardProps) {
  const { ref, isVisible } = useScrollAnimation();
  const IconComponent = iconMap[icon] || Leaf;

  return (
    <div
      ref={ref}
      className={cn(
        'group relative overflow-hidden rounded-[1.75rem] border border-[#ddd4c6] bg-[rgba(255,251,245,0.82)] shadow-[0_20px_60px_rgba(49,46,36,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(49,46,36,0.16)] backdrop-blur-sm',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {image && (
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={image}
            alt={imageAlt ?? `茅山颐园康养小镇${title}相关实景`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#162217]/65 via-transparent to-transparent" />
        </div>
      )}

      <div className={cn('relative p-6', image && '-mt-10')}>
        <div className="rounded-[1.4rem] bg-[rgba(255,252,247,0.94)] p-6 shadow-[0_16px_50px_rgba(42,42,36,0.14)]">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#244634]">
            <IconComponent className="h-6 w-6 text-white" />
          </div>
          <h3 className="serif-title text-2xl text-[#1b231c]">{title}</h3>
          <p className="mt-3 text-sm leading-7 text-[#5f6257]">{description}</p>
        </div>
      </div>
    </div>
  );
}
