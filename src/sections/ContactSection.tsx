import { homeData } from '@/data/homeData';
import { SectionTitle } from '@/components/SectionTitle';
import { QRCodeSection } from '@/components/QRCodeSection';
import { ContactForm } from '@/components/ContactForm';

export function ContactSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#2D5A45]">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <SectionTitle
          title={homeData.contact.title}
          description={homeData.contact.subtitle}
          light
        />

        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          <QRCodeSection />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
