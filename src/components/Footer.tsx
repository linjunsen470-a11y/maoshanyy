import { Link } from 'react-router-dom';
import { Phone, MapPin } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-semibold mb-4">{siteConfig.name}</h3>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              生态养生，自主享老
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              让每一位入住颐园的长者实现"快乐、自由、健康、长寿"的梦想
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-medium mb-4">快速链接</h4>
            <ul className="space-y-2">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-medium mb-4">联系方式</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="flex items-center space-x-2 text-white/60 hover:text-white text-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>{siteConfig.contact.phone}</span>
                </a>
              </li>
              <li className="flex items-start space-x-2 text-white/60 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>

          {/* QR Code */}
          <div>
            <h4 className="text-lg font-medium mb-4">微信咨询</h4>
            <div className="bg-white p-3 rounded-lg inline-block">
              <img
                src="/images/qrcode/wechat-qr.png"
                alt="微信二维码"
                className="w-24 h-24 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=wechat';
                }}
              />
            </div>
            <p className="text-white/60 text-sm mt-2">
              扫码添加 {siteConfig.contact.name}
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} {siteConfig.name} 版权所有
            </p>
            <p className="text-white/40 text-sm">
              {siteConfig.author}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
