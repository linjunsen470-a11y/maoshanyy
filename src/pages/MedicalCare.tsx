import { medicalData } from '@/data/medicalData';
import { pageSEO, buildStructuredData } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { SEO } from '@/components/SEO';
import { Check, FileText, Stethoscope, ClipboardCheck, Shield, UserCheck, Heart, HandHelping, Activity, Home, Clock, ArrowRight, CreditCard } from 'lucide-react';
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
      {/* Hero */}
      <HeroSection
        title={medicalData.hero.title}
        subtitle={medicalData.hero.subtitle}
        description={medicalData.hero.description}
        highlights={medicalData.hero.highlights}
        backgroundImage={medicalData.hero.image}
        minHeight="70vh"
      />

      {/* Jiangnan Hospital */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="page-shell">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionTitle
                title={medicalData.jiangnanHospital.title}
                subtitle={medicalData.jiangnanHospital.subtitle}
                align="left"
                className="mb-6"
              />
              <p className="text-[#6B6B6B] leading-relaxed mb-6">
                {medicalData.jiangnanHospital.description}
              </p>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {medicalData.jiangnanHospital.features.map((feature) => (
                  <div key={feature.label} className="bg-[#E8F0E9] p-4 rounded-lg text-center">
                    <div className="text-xl font-bold text-[#2D5A45]">
                      {feature.value}
                      <span className="text-sm">{feature.unit}</span>
                    </div>
                    <div className="text-xs text-[#6B6B6B]">{feature.label}</div>
                  </div>
                ))}
              </div>
              <ul className="space-y-2">
                {medicalData.jiangnanHospital.services.map((service) => (
                  <li key={service} className="flex items-center space-x-2">
                    <Check className="w-5 h-5 text-[#2D5A45]" />
                    <span className="text-[#1A1A1A]">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              {medicalData.jiangnanHospital.images.map((image, index) => (
                <div key={index} className="aspect-[16/9] rounded-xl overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Health Management */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6]">
        <div className="page-shell">
          <SectionTitle
            title={medicalData.healthManagement.title}
            description={medicalData.healthManagement.description}
          />

          <div className="mt-8 text-center">
            <span className="inline-block bg-[#2D5A45] text-white px-4 py-2 rounded-full text-sm">
              {medicalData.healthManagement.principle}
            </span>
          </div>

          <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {medicalData.healthManagement.services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Heart;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-[#E8F0E9] rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-[#2D5A45]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-[#6B6B6B] text-sm">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sangyutang */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="page-shell">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src={medicalData.sangyutang.image}
                alt={medicalData.sangyutang.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <SectionTitle
                title={medicalData.sangyutang.title}
                subtitle={medicalData.sangyutang.subtitle}
                align="left"
                className="mb-6"
              />
              <p className="text-[#6B6B6B] leading-relaxed mb-6">
                {medicalData.sangyutang.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {medicalData.sangyutang.features.map((feature) => (
                  <span
                    key={feature}
                    className="bg-[#E8F0E9] text-[#2D5A45] px-3 py-1 rounded-full text-sm"
                  >
                    {feature}
                  </span>
                ))}
              </div>
              <div className="space-y-4">
                {medicalData.sangyutang.services.map((service, index) => {
                  const IconComponent = iconMap[service.icon] || Heart;
                  return (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-[#2D5A45] rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-medium text-[#1A1A1A]">{service.title}</h4>
                        <p className="text-sm text-[#6B6B6B]">{service.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Security */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6]">
        <div className="page-shell">
          <SectionTitle
            title={medicalData.medicalSecurity.title}
            description={medicalData.medicalSecurity.description}
          />

          <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {medicalData.medicalSecurity.items.map((item, index) => {
              const IconComponent = iconMap[item.icon] || Heart;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl text-center hover:shadow-md transition-shadow"
                >
                  <div className="w-14 h-14 bg-[#2D5A45] rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#6B6B6B] text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="py-20 lg:py-28 bg-[#2D5A45]">
        <div className="page-shell">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold text-white mb-4">
              {medicalData.promise.title}
            </h2>
            <p className="text-white/80">{medicalData.promise.description}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {medicalData.promise.promises.map((promise, index) => (
              <div
                key={index}
                className="rounded-lg bg-[rgba(255,255,255,0.12)] p-4 text-center backdrop-blur-sm"
              >
                <Check className="w-6 h-6 text-white mx-auto mb-2" />
                <span className="text-white text-sm">{promise}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      </main>
    </>
  );
}
