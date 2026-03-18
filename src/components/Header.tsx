import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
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
      <div className="page-shell pt-4">
        <div
          className={`flex items-center justify-between rounded-full border px-3 transition-all duration-300 lg:px-5 ${
            isScrolled
              ? 'border-[#ddd5c8] bg-[#fcfaf6]/90 shadow-[0_12px_40px_rgba(40,40,32,0.12)] backdrop-blur-xl'
              : 'border-white/14 bg-black/12 backdrop-blur-md'
          }`}
        >
          <Link to="/" className="flex min-w-0 items-center gap-3 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f3a2d] text-sm font-semibold text-white">
              茅
            </div>
            <div className="min-w-0">
              <span
                className={`block truncate text-lg font-semibold transition-colors lg:text-xl ${
                  isScrolled ? 'text-[#152019]' : 'text-white'
                }`}
              >
                {siteConfig.name}
              </span>
              <span
                className={`hidden text-xs tracking-[0.28em] lg:block ${
                  isScrolled ? 'text-[#6b6f65]' : 'text-white/62'
                }`}
              >
                FOREST WELLNESS LIVING
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-2 px-2 py-2">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  isActive(item.href)
                    ? 'bg-[#244634] text-white shadow-lg'
                    : isScrolled
                    ? 'text-[#213128] hover:bg-[#f0ebe2]'
                    : 'text-white/88 hover:bg-white/10'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4 py-3">
            <a
              href={`tel:${siteConfig.contact.phoneRaw}`}
              className={`flex items-center gap-2 text-sm transition-colors ${
                isScrolled ? 'text-[#203027]' : 'text-white'
              }`}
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

          <button className="lg:hidden p-3" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? (
              <X className={`h-6 w-6 ${isScrolled ? 'text-[#1A1A1A]' : 'text-white'}`} />
            ) : (
              <Menu className={`h-6 w-6 ${isScrolled ? 'text-[#1A1A1A]' : 'text-white'}`} />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="page-shell lg:hidden">
          <div className="mt-3 overflow-hidden rounded-[1.75rem] border border-[#e1d9cc] bg-[#fcfaf6]/96 shadow-[0_18px_50px_rgba(40,40,32,0.12)] backdrop-blur-xl">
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
