import { Phone, User } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function QRCodeSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`bg-white rounded-2xl p-6 lg:p-8 shadow-lg transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="flex flex-col md:flex-row items-center gap-6 lg:gap-8">
        {/* QR Code */}
        <div className="flex-shrink-0">
          <div className="bg-[#FAF9F6] p-4 rounded-xl">
            <img
              src="/images/qrcode/wechat-qr.png"
              alt="微信二维码"
              className="w-32 h-32 lg:w-40 lg:h-40 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=wechat';
              }}
            />
          </div>
          <p className="text-center text-sm text-[#6B6B6B] mt-3">
            扫码添加微信
          </p>
        </div>

        {/* Contact Info */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-2 mb-3">
            <User className="w-5 h-5 text-[#2D5A45]" />
            <span className="text-lg font-medium text-[#1A1A1A]">
              康养规划师：{siteConfig.contact.name}
            </span>
          </div>
          <a
            href={`tel:${siteConfig.contact.phoneRaw}`}
            className="flex items-center justify-center md:justify-start space-x-2 text-2xl lg:text-3xl font-semibold text-[#2D5A45] hover:text-[#234a38] transition-colors"
          >
            <Phone className="w-6 h-6" />
            <span>{siteConfig.contact.phone}</span>
          </a>
          <p className="text-[#6B6B6B] mt-4">
            欢迎致电咨询，我们将为您提供专业的康养规划服务
          </p>
        </div>
      </div>
    </div>
  );
}
