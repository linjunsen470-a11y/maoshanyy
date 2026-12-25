import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  href?: string;
}

export function FeatureCard({
  title,
  description,
  image,
  imageAlt,
  href,
}: FeatureCardProps) {
  const content = (
    <article className="clean-card group flex h-full flex-col overflow-hidden transition-colors duration-150 hover:border-[#c9c3b6]">
      {image && (
        <div className="aspect-[4/3] overflow-hidden bg-[#ece9e0]">
          <img
            src={image}
            alt={imageAlt ?? `茅山颐园${title}实景`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="serif-title text-xl text-[#1c241e]">{title}</h3>
        <p className="mt-2.5 flex-1 text-sm leading-7 text-[#586159]">
          {description}
        </p>
        {href && (
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#244634]">
            <span>了解详情</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
    </article>
  );

  if (href) {
    return (
      <Link to={href} className="block h-full focus-visible:rounded-2xl">
        {content}
      </Link>
    );
  }

  return content;
}
