import { Link } from 'react-router-dom';
import { Phone, MapPin } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { assetPaths } from '@/data/assetPaths';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#132018] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${assetPaths.aerialForestNight})` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(19,32,24,0.82),rgba(19,32,24,0.96))]" />

      <div className="page-shell relative py-14 lg:py-20">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_20px_70px_rgba(0,0,0,0.2)] backdrop-blur-md lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_0.7fr_0.8fr_0.7fr] lg:gap-10">
            <div>
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] border border-white/10 bg-[rgba(255,255,255,0.08)]">
                  <img
                    src={assetPaths.brandLogo}
                    alt={`${siteConfig.name} logo`}
                    className="h-16 w-16 object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-3xl">{siteConfig.name}</h3>
                  <p className="mt-2 text-xs uppercase tracking-[0.32em] text-white/60">
                    {siteConfig.brandSubline}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-7 text-white/70">{siteConfig.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/15 bg-[rgba(255,255,255,0.08)] px-4 py-2 text-sm text-white/80">
                  {siteConfig.project.area}
                </span>
                <span className="rounded-full border border-white/15 bg-[rgba(255,255,255,0.08)] px-4 py-2 text-sm text-white/80">
                  {siteConfig.project.beds} 床位
                </span>
                <span className="rounded-full border border-white/15 bg-[rgba(255,255,255,0.08)] px-4 py-2 text-sm text-white/80">
                  {siteConfig.project.forestCoverage} 森林覆盖
                </span>
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-medium">快速链接</h4>
              <ul className="space-y-3">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-medium">联系方式</h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href={`tel:${siteConfig.contact.phoneRaw}`}
                    className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{siteConfig.contact.phone}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2 text-sm leading-6 text-white/70">
                  <MapPin className="mt-1 h-4 w-4 flex-shrink-0" />
                  <span>{siteConfig.contact.address}</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-medium">微信咨询</h4>
              <div className="inline-flex rounded-[1.4rem] bg-white p-3">
                <img
                  src="/images/qrcode/wechat-qr.png"
                  alt="微信二维码"
                  className="h-24 w-24 object-contain"
                />
              </div>
              <p className="mt-3 text-sm text-white/70">扫码添加 {siteConfig.contact.name}</p>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-sm text-white/50 lg:flex lg:items-center lg:justify-between">
            <p>
              © {new Date().getFullYear()} {siteConfig.name} 版权所有
            </p>
            <p className="mt-2 lg:mt-0">{siteConfig.author}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
