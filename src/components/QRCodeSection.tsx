import { Phone, User } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function QRCodeSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`rounded-[1.75rem] border border-[rgba(255,255,255,0.16)] bg-[rgba(255,252,247,0.96)] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.14)] transition-all duration-700 lg:p-8 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="flex flex-col items-center gap-6 md:flex-row lg:gap-8">
        <div className="flex-shrink-0">
          <div className="rounded-[1.25rem] bg-[#f7f1e6] p-4">
            <img
              src="/images/qrcode/wechat-qr.png"
              alt="茅山颐园康养小镇微信咨询二维码"
              className="h-32 w-32 object-contain lg:h-40 lg:w-40"
            />
          </div>
          <p className="mt-3 text-center text-sm text-[#6b6f65]">扫码添加微信</p>
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="mb-3 inline-flex rounded-full bg-[#eef2ea] px-4 py-2 text-xs uppercase tracking-[0.28em] text-[#5f6257]">
            电话与微信均可咨询
          </div>
          <div className="mb-3 flex items-center justify-center gap-2 md:justify-start">
            <User className="h-5 w-5 text-[#2D5A45]" />
            <span className="text-lg font-medium text-[#1A1A1A]">
              接待联系人：{siteConfig.contact.name}
            </span>
          </div>
          <a
            href={`tel:${siteConfig.contact.phoneRaw}`}
            className="flex items-center justify-center gap-2 text-2xl font-semibold text-[#2D5A45] transition-colors hover:text-[#234a38] lg:text-3xl md:justify-start"
          >
            <Phone className="h-6 w-6" />
            <span>{siteConfig.contact.phone}</span>
          </a>
          <p className="mt-4 leading-7 text-[#6B6B6B]">
            如您希望进一步了解园区情况，可通过电话或微信与我们联系，我们将协助您安排参观时间并解答相关问题。
          </p>
        </div>
      </div>
    </div>
  );
}
