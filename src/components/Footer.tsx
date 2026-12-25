import { Link } from 'react-router-dom';
import { Phone, MapPin } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { assetPaths } from '@/data/assetPaths';

export function Footer() {
  return (
    <footer className="border-t border-[#e5e1d7] bg-[#f3f1ea] text-[#1c241e]">
      <div className="page-shell py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_auto]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={assetPaths.brandLogo}
                alt="茅山颐园品牌标识"
                width={40}
                height={40}
                loading="lazy"
                className="h-10 w-10 object-contain"
              />
              <div>
                <p className="serif-title text-xl font-semibold text-[#1c241e]">
                  {siteConfig.name}
                </p>
                <p className="text-xs text-[#767f77]">{siteConfig.brandSubline}</p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#586159]">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#1c241e]">站内导航</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm text-[#586159] transition-colors duration-150 hover:text-[#244634]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#1c241e]">联系与地址</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#586159]">
              <li>
                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="inline-flex items-center gap-2 font-medium text-[#244634] tabular-nums transition-colors duration-150 hover:text-[#1b3628]"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>
                    {siteConfig.contact.phone}（{siteConfig.contact.name}）
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-2 leading-6">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#767f77]" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start lg:items-center">
            <div className="rounded-xl border border-[#e5e1d7] bg-white p-2.5">
              <img
                src={siteConfig.contact.wechatQR}
                alt="茅山颐园微信咨询二维码"
                width={96}
                height={96}
                loading="lazy"
                className="h-24 w-24 object-contain"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#586159]">
              扫码添加 {siteConfig.contact.name}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#e5e1d7] pt-6 text-xs text-[#767f77] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} 版权所有
          </p>
          <p>{siteConfig.author}</p>
        </div>
      </div>
    </footer>
  );
}
