import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';
import { 
  Trees, 
  Home, 
  HeartPulse, 
  BookOpen, 
  Leaf,
  type LucideIcon 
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
  delay?: number;
}

export function FeatureCard({
  title,
  description,
  icon,
  image,
  delay = 0,
}: FeatureCardProps) {
  const { ref, isVisible } = useScrollAnimation();
  
  const IconComponent = iconMap[icon] || Leaf;

  return (
    <div
      ref={ref}
      className={cn(
        'group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-lg transition-all duration-500',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {image && (
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="p-6">
        <div className="w-12 h-12 rounded-lg bg-[#E8F0E9] flex items-center justify-center mb-4">
          <IconComponent className="w-6 h-6 text-[#2D5A45]" />
        </div>
        <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">{title}</h3>
        <p className="text-[#6B6B6B] text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
