import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { assetPaths } from '@/data/assetPaths';
import { Button } from '@/components/ui/button';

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

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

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
          className={`grid items-center gap-3 rounded-[2rem] border px-3 py-2 transition-all duration-300 lg:grid-cols-[auto_1fr_auto] lg:px-5 ${
            isScrolled
              ? 'border-[#ddd5c8] bg-[rgba(252,248,241,0.94)] shadow-[0_18px_44px_rgba(40,40,32,0.12)] backdrop-blur-xl'
              : 'border-white/40 bg-[rgba(250,246,239,0.78)] shadow-[0_18px_44px_rgba(22,28,23,0.12)] backdrop-blur-xl'
          }`}
        >
          <Link to="/" className="flex min-w-0 items-center gap-3 py-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-[1.15rem] border border-[#ddd1bf] bg-[rgba(255,252,247,0.92)] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
              <img
                src={assetPaths.brandLogo}
                alt={`${siteConfig.name} logo`}
                className="h-12 w-12 object-contain"
              />
            </div>
            <div className="min-w-0">
              <span className="block truncate text-lg font-semibold text-[#162019] lg:text-[1.75rem]">
                {siteConfig.name}
              </span>
              <span className="block text-[0.64rem] uppercase tracking-[0.34em] text-[#6e7067] sm:text-[0.72rem]">
                {siteConfig.brandSubline}
              </span>
            </div>
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-1 px-2 lg:flex xl:gap-2">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-all xl:px-4 ${
                  isActive(item.href)
                    ? 'bg-[#244634] text-white shadow-lg'
                    : 'text-[#233126] hover:bg-[rgba(36,70,52,0.08)]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 py-2 lg:flex">
            <a
              href={`tel:${siteConfig.contact.phoneRaw}`}
              className="flex items-center gap-2 whitespace-nowrap text-sm text-[#213127] transition-colors hover:text-[#244634]"
            >
              <Phone className="w-4 h-4" />
              <span>{siteConfig.contact.phone}</span>
            </a>
            <Button
              asChild
              className="h-11 rounded-full bg-[#d3b06b] px-6 text-[#172017] hover:bg-[#ddb978]"
            >
              <Link to="/contact">预约咨询</Link>
            </Button>
          </div>

          <button
            className="justify-self-end rounded-full p-3 text-[#1b251e] lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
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
          <div className="mt-3 overflow-hidden rounded-[1.75rem] border border-[#e1d9cc] bg-[rgba(252,248,241,0.96)] shadow-[0_18px_50px_rgba(40,40,32,0.12)] backdrop-blur-xl">
            <nav className="flex flex-col py-3">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`px-4 py-3 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? 'bg-[#eef2ea] text-[#244634]'
                      : 'text-[#1A1A1A] hover:bg-[#f3eee6]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 border-t px-4 py-3">
                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="flex items-center gap-2 text-sm text-[#1A1A1A]"
                >
                  <Phone className="w-4 h-4" />
                  <span>{siteConfig.contact.phone}</span>
                </a>
              </div>
              <div className="px-4 py-3">
                <Button asChild className="w-full rounded-full bg-[#244634] text-white hover:bg-[#1c3729]">
                  <Link to="/contact">预约咨询</Link>
                </Button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
