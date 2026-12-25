import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PreviewSectionProps {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  link: string;
  image: string;
  imageAlt?: string;
  reverse?: boolean;
}

export function PreviewSection({
  title,
  subtitle,
  description,
  features,
  link,
  image,
  imageAlt,
  reverse = false,
}: PreviewSectionProps) {
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <div className={cn(reverse ? 'lg:order-2' : 'lg:order-1')}>
        <p className="text-sm font-medium text-[#244634]">{subtitle}</p>
        <h3 className="serif-title mt-2.5 text-2xl text-[#1c241e] sm:text-3xl">
          {title}
        </h3>
        <p className="mt-4 text-[15px] leading-7 text-[#586159] sm:text-base sm:leading-8">
          {description}
        </p>

        <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2.5 text-sm text-[#1c241e]"
            >
              <Check className="h-4 w-4 shrink-0 text-[#244634]" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7">
          <Link
            to={link}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#244634] transition-colors duration-150 hover:text-[#1b3628]"
          >
            <span>进一步了解{subtitle}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className={cn(reverse ? 'lg:order-1' : 'lg:order-2')}>
        <div className="photo-frame aspect-[4/3]">
          <img
            src={image}
            alt={imageAlt ?? `茅山颐园${title}实景`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
