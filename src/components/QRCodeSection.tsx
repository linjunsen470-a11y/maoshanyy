import { Phone, User } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export function QRCodeSection() {
  return (
    <div className="clean-card p-6 sm:p-8">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8">
        <div className="shrink-0 text-center">
          <div className="rounded-xl border border-[#e5e1d7] bg-[#faf9f5] p-3">
            <img
              src={siteConfig.contact.wechatQR}
              alt="茅山颐园微信咨询二维码"
              width={144}
              height={144}
              loading="lazy"
              className="h-32 w-32 object-contain sm:h-36 sm:w-36"
            />
          </div>
          <p className="mt-2.5 text-xs text-[#586159]">微信扫码预约咨询</p>
        </div>

        <div className="flex-1 text-center sm:text-left">
          <p className="text-sm font-medium text-[#244634]">电话与微信均可预约</p>
          <a
            href={`tel:${siteConfig.contact.phoneRaw}`}
            className="mt-2 inline-flex items-center gap-2 text-2xl font-semibold text-[#1c241e] tabular-nums transition-colors duration-150 hover:text-[#244634] sm:text-3xl"
          >
            <Phone className="h-5 w-5 text-[#244634]" />
            <span>{siteConfig.contact.phone}</span>
          </a>
          <div className="mt-2 flex items-center justify-center gap-1.5 text-sm text-[#586159] sm:justify-start">
            <User className="h-4 w-4 text-[#767f77]" />
            <span>接待联系人：{siteConfig.contact.name}</span>
          </div>
          <p className="mt-3.5 text-sm leading-7 text-[#586159]">
            如需了解园区环境、房型与入住安排，或预约 2 天 1 夜参观体验，欢迎随时电话或微信联系。
          </p>
        </div>
      </div>
    </div>
  );
}
