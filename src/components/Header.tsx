import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { assetPaths } from '@/data/assetPaths';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const isActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="page-shell pt-4 md:pt-5">
        <div
          className={`flex items-center justify-between gap-3 rounded-[1.75rem] border px-3 py-2 transition-all duration-300 lg:gap-6 lg:rounded-[2rem] lg:px-5 ${
            isScrolled
              ? 'border-[#ddd5c8] bg-[rgba(252,248,241,0.94)] shadow-[0_18px_44px_rgba(40,40,32,0.12)] backdrop-blur-xl'
              : 'border-white/40 bg-[rgba(250,246,239,0.78)] shadow-[0_18px_44px_rgba(22,28,23,0.12)] backdrop-blur-xl'
          }`}
        >
          <Link
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex min-w-0 flex-1 items-center gap-2.5 py-1.5 lg:w-[300px] lg:min-w-[300px] lg:flex-none lg:gap-3.5 lg:py-2"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.95rem] border border-[#ddd1bf] bg-[rgba(255,252,247,0.92)] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:h-12 sm:w-12 lg:h-14 lg:w-14 lg:rounded-[1.15rem]">
              <img
                src={assetPaths.brandLogo}
                alt="茅山颐园康养小镇品牌标识"
                className="h-9 w-9 object-contain sm:h-10 sm:w-10 lg:h-12 lg:w-12"
              />
            </div>
            <div className="min-w-0 lg:min-w-[210px]">
              <span className="block truncate text-base font-semibold text-[#162019] sm:text-lg lg:text-[1.7rem]">
                {siteConfig.name}
              </span>
              <span className="hidden truncate whitespace-nowrap text-[0.68rem] tracking-[0.24em] text-[#6e7067] sm:block lg:text-[0.72rem]">
                {siteConfig.brandSubline}
              </span>
            </div>
          </Link>

          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-1 px-2 lg:flex xl:gap-1.5">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`whitespace-nowrap rounded-full px-3.5 py-2.5 text-base font-medium transition-all xl:px-4 xl:text-[1.05rem] ${
                  isActive(item.href)
                    ? 'bg-[#244634] text-white shadow-lg'
                    : 'text-[#233126] hover:bg-[rgba(36,70,52,0.08)]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d9ceba] bg-[rgba(255,252,247,0.88)] text-[#1b251e] shadow-[0_8px_24px_rgba(36,50,42,0.08)] lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? '关闭菜单' : '打开菜单'}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="page-shell lg:hidden">
          <div className="mt-3 overflow-hidden rounded-[1.75rem] border border-[#e1d9cc] bg-[rgba(252,248,241,0.98)] shadow-[0_22px_56px_rgba(40,40,32,0.14)] backdrop-blur-xl">
            <div className="border-b border-[#ece2d2] px-4 py-4">
              <p className="text-xs uppercase tracking-[0.28em] text-[#7a715f]">页面导航</p>
              <p className="mt-2 text-sm leading-6 text-[#4f564d]">
                您可以从这里进入各页面，或直接预约参观、电话咨询。
              </p>
            </div>
            <nav className="grid grid-cols-2 gap-3 p-4">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`rounded-[1.15rem] px-4 py-4 text-[1.05rem] font-medium transition-colors ${
                    isActive(item.href)
                      ? 'bg-[#244634] text-white shadow-[0_14px_30px_rgba(36,70,52,0.16)]'
                      : 'border border-[#e7dccb] bg-white text-[#1A1A1A] hover:bg-[#f3eee6]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
