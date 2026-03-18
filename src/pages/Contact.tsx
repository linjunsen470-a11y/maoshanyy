import { useState } from 'react';
import { Link } from 'react-router-dom';
import { contactData } from '@/data/contactData';
import { pageSEO, buildStructuredData } from '@/data/seoData';
import { HeroSection } from '@/components/HeroSection';
import { SectionTitle } from '@/components/SectionTitle';
import { QRCodeSection } from '@/components/QRCodeSection';
import { ContactForm } from '@/components/ContactForm';
import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { MapPin, ChevronDown, ChevronUp, Bus, Train, Car, TrainFront } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Bus,
  Train,
  Car,
  Subway: TrainFront,
};

export function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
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
          minHeight="60vh"
        />

        <section className="py-20 lg:py-28">
          <div className="page-shell">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
              <QRCodeSection />
              <ContactForm />
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className="page-shell">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              <div>
                <SectionTitle
                  title={contactData.contact.address.title}
                  align="left"
                  className="mb-6"
                />
                <div className="overflow-hidden rounded-[1.75rem] border border-[#e0d7ca] bg-white shadow-sm">
                    <img
                      src={contactData.contact.address.mapImage}
                      alt={contactData.contact.address.mapAlt}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  <div className="p-6">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-6 h-6 text-[#2D5A45] flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-[#1A1A1A] text-lg">{contactData.contact.address.full}</p>
                        <p className="text-[#6B6B6B] mt-1">{contactData.contact.address.note}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <SectionTitle
                  title={contactData.transportation.title}
                  align="left"
                  className="mb-6"
                />
                <div className="space-y-4">
                  {contactData.transportation.methods.map((method, index) => {
                    const IconComponent = iconMap[method.icon] || Car;
                    return (
                      <div
                        key={index}
                        className="surface-card rounded-[1.5rem] p-4 flex items-start space-x-4"
                      >
                        <div className="w-10 h-10 bg-[#E8F0E9] rounded-lg flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-5 h-5 text-[#2D5A45]" />
                        </div>
                        <div>
                          <h4 className="font-medium text-[#1A1A1A]">{method.title}</h4>
                          <p className="text-sm text-[#6B6B6B]">{method.description}</p>
                          <p className="text-sm text-[#6B6B6B]">{method.detail}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-[#2D5A45]">
          <div className="page-shell">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-semibold text-white mb-4">
                {contactData.visit.title}
              </h2>
              <p className="text-white/80 mb-8">{contactData.visit.description}</p>
              
              <div className="mb-8 rounded-2xl bg-[rgba(255,255,255,0.12)] p-8 backdrop-blur-sm">
                <div className="text-5xl font-bold text-white mb-2">
                  {contactData.visit.price}
                  <span className="text-2xl">{contactData.visit.unit}</span>
                </div>
                <p className="text-white/80">{contactData.visit.note}</p>
                
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {contactData.visit.features.map((feature) => (
                    <div key={feature} className="rounded-lg bg-[rgba(255,255,255,0.12)] p-3">
                      <span className="text-white text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className="page-shell">
            <SectionTitle
              title={contactData.visitGuide.title}
              description={contactData.visitGuide.description}
            />

            <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-3">
              {contactData.visitGuide.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.5rem] border border-[#e4d9ca] bg-white p-6 shadow-[0_16px_42px_rgba(42,40,31,0.06)]"
                >
                  <h3 className="serif-title text-2xl text-[#1c261f]">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#5f6257]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-white">
          <div className="page-shell">
            <SectionTitle
              title={contactData.faq.title}
              subtitle="常问常答"
              description="如果您希望先了解一些基础情况，可以先阅读这些常见问题；如已有明确关注点，也欢迎直接预约参观。"
            />

            <div className="mt-8 flex justify-center">
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-full border-[#d7cab5] bg-[#fbf6ee] px-6 text-[#1b261d] hover:bg-[#f2eadf]"
              >
                <Link to="/faq">查看更多问题</Link>
              </Button>
            </div>

            <div className="mt-12 max-w-3xl mx-auto space-y-4">
              {contactData.faq.items.map((item, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-[1.5rem] border border-[#e3d9cb] bg-white shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-[#f7f1e6]"
                  >
                    <span className="font-medium text-[#1A1A1A]">{item.question}</span>
                    {openFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-[#6B6B6B]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#6B6B6B]" />
                    )}
                  </button>
                  {openFaq === index && (
                    <div className="px-4 pb-4">
                      <p className="text-[#6B6B6B]">{item.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
