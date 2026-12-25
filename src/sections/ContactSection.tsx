import { homeData } from '@/data/homeData';
import { SectionTitle } from '@/components/SectionTitle';
import { QRCodeSection } from '@/components/QRCodeSection';

export function ContactSection() {
  return (
    <section className="border-t border-[#e5e1d7] bg-[#faf9f5] py-16 lg:py-24">
      <div className="page-shell">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <SectionTitle
            subtitle={homeData.contact.subtitle}
            title={homeData.contact.title}
            description={homeData.contact.description}
          />
          <QRCodeSection />
        </div>
      </div>
    </section>
  );
}
