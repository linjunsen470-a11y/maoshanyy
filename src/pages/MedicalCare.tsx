import { medicalData } from '@/data/medicalData';
import { pageSEO, buildStructuredData } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { SEO } from '@/components/SEO';
import {
  Check,
  FileText,
  Stethoscope,
  ClipboardCheck,
  Shield,
  UserCheck,
  Heart,
  HandHelping,
  Activity,
  Home,
  Clock,
  ArrowRight,
  CreditCard,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  FileText,
  Stethoscope,
  ClipboardCheck,
  Shield,
  UserCheck,
  Heart,
  HandHelping,
  Activity,
  Home,
  Clock,
  ArrowRight,
  CreditCard,
};

export function MedicalCare() {
  const seo = pageSEO.medicalCare;
  const structuredData = buildStructuredData({
    breadcrumbItems: [
      { name: '首页', url: '/' },
      { name: '医疗照护', url: '/medical-care' },
    ],
  });

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        ogImage={seo.ogImage}
        canonical="/medical-care"
        structuredData={structuredData}
      />

      <main>
        <HeroSection
          title={medicalData.hero.title}
          subtitle={medicalData.hero.subtitle}
          description={medicalData.hero.description}
          highlights={medicalData.hero.highlights}
          backgroundImage={medicalData.hero.image}
        />

        <section className="bg-white py-16 lg:py-24">
          <div className="page-shell">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionTitle
                  subtitle={medicalData.jiangnanHospital.subtitle}
                  title={medicalData.jiangnanHospital.title}
                  description={medicalData.jiangnanHospital.description}
                />

                <dl className="mt-7 grid grid-cols-3 gap-4 border-y border-[#e5e1d7] py-5">
                  {medicalData.jiangnanHospital.features.map((feature) => (
                    <div key={feature.label}>
                      <dt className="text-xs text-[#586159] sm:text-sm">
                        {feature.label}
                      </dt>
                      <dd className="mt-1 text-xl font-semibold text-[#244634] tabular-nums sm:text-2xl">
                        {feature.value}
                        <span className="ml-0.5 text-xs font-normal sm:text-sm">
                          {feature.unit}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-6 space-y-2.5">
                  {medicalData.jiangnanHospital.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-center gap-2.5 text-sm text-[#1c241e]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#244634]" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                {medicalData.jiangnanHospital.images.map((image) => (
                  <div key={image.src} className="photo-frame aspect-[16/10]">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle={medicalData.healthManagement.principle}
              title={medicalData.healthManagement.title}
              description={medicalData.healthManagement.description}
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
              {medicalData.healthManagement.services.map((service) => {
                const IconComponent = iconMap[service.icon] || Heart;
                return (
                  <div key={service.title} className="clean-card p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef3ee] text-[#244634]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="serif-title mt-4 text-lg text-[#1c241e]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#586159]">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] bg-white py-16 lg:py-24">
          <div className="page-shell">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="photo-frame aspect-[4/3]">
                <img
                  src={medicalData.sangyutang.image}
                  alt={medicalData.sangyutang.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <SectionTitle
                  subtitle={medicalData.sangyutang.subtitle}
                  title={medicalData.sangyutang.title}
                  description={medicalData.sangyutang.description}
                />

                <div className="mt-5 flex flex-wrap gap-2">
                  {medicalData.sangyutang.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-md bg-[#eef3ee] px-3 py-1 text-sm text-[#244634]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="mt-7 space-y-4 border-t border-[#e5e1d7] pt-6">
                  {medicalData.sangyutang.services.map((service) => {
                    const IconComponent = iconMap[service.icon] || Heart;
                    return (
                      <div key={service.title} className="flex items-start gap-3.5">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eef3ee] text-[#244634]">
                          <IconComponent className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="text-base font-medium text-[#1c241e]">
                            {service.title}
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-[#586159]">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] py-16 lg:py-24">
          <div className="page-shell">
            <SectionTitle
              subtitle="就医衔接"
              title={medicalData.medicalSecurity.title}
              description={medicalData.medicalSecurity.description}
            />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
              {medicalData.medicalSecurity.items.map((item) => {
                const IconComponent = iconMap[item.icon] || Heart;
                return (
                  <div key={item.title} className="clean-card p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef3ee] text-[#244634]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="serif-title mt-4 text-lg text-[#1c241e]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#586159]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 rounded-2xl border border-[#d6e2d7] bg-[#eef3ee] p-6 sm:p-8">
              <div className="max-w-2xl">
                <h3 className="serif-title text-2xl text-[#1c241e]">
                  {medicalData.promise.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#586159]">
                  {medicalData.promise.description}
                </p>
              </div>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {medicalData.promise.promises.map((promise) => (
                  <li
                    key={promise}
                    className="flex items-center gap-2.5 rounded-lg border border-[#d6e2d7] bg-white/85 px-4 py-3 text-sm text-[#1c241e]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#244634]" />
                    <span>{promise}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
