import { Link } from 'react-router-dom';
import { MapPin, Bus, Train, Car, TrainFront, Check, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { contactData } from '@/data/contactData';
import { pageSEO, buildStructuredData } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { QRCodeSection } from '@/components/QRCodeSection';
import { SEO } from '@/components/SEO';

const iconMap: Record<string, LucideIcon> = {
  Bus,
  Train,
  Car,
  Subway: TrainFront,
};

export function Contact() {
  const seo = pageSEO.contact;
  const structuredData = buildStructuredData({
    breadcrumbItems: [
      { name: '首页', url: '/' },
      { name: '预约参观', url: '/contact' },
    ],
  });

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        ogImage={seo.ogImage}
        canonical="/contact"
        structuredData={structuredData}
      />

      <main>
        <HeroSection
          title={contactData.hero.title}
          subtitle={contactData.hero.subtitle}
          description={contactData.hero.description}
          highlights={contactData.hero.highlights}
          backgroundImage={contactData.hero.image}
        />

        <section className="py-16 lg:py-24">
          <div className="page-shell">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
              <QRCodeSection />

              <div className="flex flex-col justify-between rounded-2xl border border-[#d6e2d7] bg-[#eef3ee] p-6 sm:p-8">
                <div>
                  <p className="text-sm font-medium text-[#244634]">实地短住体验</p>
                  <h2 className="serif-title mt-2 text-2xl text-[#1c241e]">
                    {contactData.visit.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-7 text-[#586159]">
                    {contactData.visit.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#d6e2d7] pt-5">
                  <div className="flex items-baseline gap-1 text-[#244634] tabular-nums">
                    <span className="text-3xl font-semibold sm:text-4xl">
                      {contactData.visit.price}
                    </span>
                    <span className="text-sm font-medium">{contactData.visit.unit}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#586159]">{contactData.visit.note}</p>

                  <ul className="mt-4 grid grid-cols-2 gap-2">
                    {contactData.visit.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-[#1c241e]"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#244634]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e5e1d7] bg-white py-16 lg:py-24">
          <div className="page-shell">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <SectionTitle
                  subtitle="园区位置"
                  title={contactData.contact.address.title}
                />
                <div className="clean-card mt-6 overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden bg-[#ece9e0]">
                    <img
                      src={contactData.contact.address.mapImage}
                      alt={contactData.contact.address.mapAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-start gap-3 p-5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#244634]" />
                    <div>
                      <p className="text-base font-medium text-[#1c241e]">
                        {contactData.contact.address.full}
                      </p>
                      <p className="mt-1 text-sm text-[#586159]">
                        {contactData.contact.address.note}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <SectionTitle
                  subtitle="到访路线"
                  title={contactData.transportation.title}
                />
                <div className="mt-6 space-y-3.5">
                  {contactData.transportation.methods.map((method) => {
                    const IconComponent = iconMap[method.icon] || Car;
                    return (
                      <div
                        key={method.title}
                        className="clean-card-subtle flex items-start gap-4 p-4 sm:p-5"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eef3ee] text-[#244634]">
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-medium text-[#1c241e]">
                            {method.title}
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-[#586159]">
                            {method.description}
                          </p>
                          <p className="text-sm leading-6 text-[#767f77]">
                            {method.detail}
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
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionTitle
                subtitle="参观建议"
                title={contactData.visitGuide.title}
                description={contactData.visitGuide.description}
              />
              <Link
                to="/faq"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-medium text-[#244634] transition-colors duration-150 hover:text-[#1b3628]"
              >
                <span>查看常见问题</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {contactData.visitGuide.items.map((item) => (
                <div key={item.title} className="clean-card p-6">
                  <h3 className="serif-title text-xl text-[#1c241e]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#586159]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
