import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  highlights?: string[];
  stats?: Array<{
    value: string;
    label: string;
  }>;
  ctaPrimary?: {
    label: string;
    href: string;
  };
  ctaSecondary?: {
    label: string;
    href: string;
  };
  backgroundImage: string;
  variant?: 'home' | 'page';
}

export function HeroSection({
  title,
  subtitle,
  description,
  highlights = [],
  stats = [],
  ctaPrimary,
  ctaSecondary,
  backgroundImage,
  variant = 'page',
}: HeroSectionProps) {
  const isHome = variant === 'home';

  return (
    <section
      className={`relative overflow-hidden bg-[#132018] ${
        isHome ? 'flex min-h-[72vh] items-end lg:min-h-[78vh]' : 'py-16 sm:py-20 lg:py-24'
      }`}
    >
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Base scrim prevents bright sky/roofs from washing out foreground text */}
      <div className="absolute inset-0 bg-[#0b1510]/52" aria-hidden="true" />
      {/* Directional scrim adds extra contrast behind the left-aligned text & bottom stats */}
      {isHome ? (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#09120d]/92 via-[#0b1610]/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-gradient-to-r from-[#09120d]/72 via-[#0b1610]/32 to-transparent lg:block"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#09120d]/82 via-[#0b1610]/50 to-[#0b1610]/15"
        />
      )}

      <div
        className={`page-shell relative z-10 ${
          isHome ? 'py-16 sm:py-20 lg:py-24' : ''
        }`}
      >
        <div className="max-w-2xl">
          {subtitle && (
            <p className="inline-flex items-center rounded-md border border-white/20 bg-[#0b1510]/60 px-3 py-1 text-xs font-medium text-[#f5e3ba] backdrop-blur-sm sm:text-sm">
              {subtitle}
            </p>
          )}
          <h1
            className={`serif-title mt-4 text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.45)] ${
              isHome
                ? 'text-3xl sm:text-5xl lg:text-[3.5rem] lg:leading-[1.15]'
                : 'text-3xl sm:text-4xl lg:text-[2.75rem]'
            }`}
          >
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-xl text-base leading-7 text-white/95 [text-shadow:0_1px_10px_rgba(0,0,0,0.4)] sm:text-[1.0625rem] sm:leading-8">
              {description}
            </p>
          )}

          {highlights.length > 0 && !isHome && (
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/95 [text-shadow:0_1px_8px_rgba(0,0,0,0.4)]">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e6c882]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {(ctaPrimary || ctaSecondary) && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {ctaPrimary && (
                <Link
                  to={ctaPrimary.href}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#d8b772] px-6 py-2.5 text-sm font-semibold text-[#131d16] transition-colors duration-150 hover:bg-[#e3c685]"
                >
                  <span>{ctaPrimary.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              {ctaSecondary && (
                <Link
                  to={ctaSecondary.href}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-white/55 bg-[#0c1811]/65 px-6 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:bg-[#0c1811]/85"
                >
                  {ctaSecondary.label}
                </Link>
              )}
            </div>
          )}
        </div>

        {isHome && stats.length > 0 && (
          <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/25 pt-6 sm:gap-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs text-white/85 [text-shadow:0_1px_8px_rgba(0,0,0,0.4)] sm:text-sm">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-xl font-semibold text-white tabular-nums [text-shadow:0_1px_10px_rgba(0,0,0,0.4)] sm:text-2xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
