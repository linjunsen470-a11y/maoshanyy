import { homeData } from '@/data/homeData';
import { SectionTitle } from '@/components/SectionTitle';
import { QRCodeSection } from '@/components/QRCodeSection';
import { ContactForm } from '@/components/ContactForm';

export function ContactSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="page-shell rounded-[2rem] bg-[linear-gradient(135deg,#1a3326_0%,#244634_60%,#2f593f_100%)] px-6 py-12 shadow-[0_28px_80px_rgba(28,54,41,0.26)] lg:px-10">
        <SectionTitle
          title={homeData.contact.title}
          subtitle="Visit & Contact"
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
