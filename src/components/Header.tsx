import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { assetPaths } from '@/data/assetPaths';

const primaryNavItems = siteConfig.nav.filter((item) => item.href !== '/contact');

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const location = useLocation();
  const isMobileMenuOpen = menuOpenPath === location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpenPath(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setMenuOpenPath(null);

  const isActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        isScrolled
          ? 'border-[#e5e1d7] bg-[#faf9f5]/95 backdrop-blur-md'
          : 'border-[#e5e1d7]/80 bg-[#faf9f5]/90 backdrop-blur-md'
      }`}
    >
      <div className="page-shell">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex shrink-0 items-center gap-2.5 focus-visible:rounded-md"
          >
            <img
              src={assetPaths.brandLogo}
              alt="茅山颐园品牌标识"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
            <div className="leading-none">
              <span className="serif-title block text-lg font-semibold text-[#1c241e]">
                {siteConfig.name}
              </span>
              <span className="mt-0.5 hidden text-[11px] text-[#767f77] sm:block">
                {siteConfig.brandSubline}
              </span>
            </div>
          </Link>

          <nav
            aria-label="主导航"
            className="hidden min-w-0 items-center gap-1 lg:flex"
          >
            {primaryNavItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-[#eef3ee] text-[#244634]'
                      : 'text-[#434c44] hover:bg-[#f2efe8] hover:text-[#1c241e]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className={`hidden whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 lg:inline-flex ${
                isActive('/contact')
                  ? 'bg-[#1b3628] text-white'
                  : 'bg-[#244634] text-white hover:bg-[#1b3628]'
              }`}
            >
              预约参观
            </Link>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#e5e1d7] bg-white text-[#1c241e] transition-colors duration-150 hover:bg-[#f3f1ea] lg:hidden"
              onClick={() =>
                setMenuOpenPath(isMobileMenuOpen ? null : location.pathname)
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMobileMenuOpen ? '关闭菜单' : '打开菜单'}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#e5e1d7] bg-[#faf9f5] lg:hidden"
        >
          <nav aria-label="移动端导航" className="page-shell py-4">
            <div className="grid grid-cols-2 gap-2">
              {primaryNavItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={closeMobileMenu}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 ${
                      active
                        ? 'bg-[#eef3ee] text-[#244634]'
                        : 'bg-white text-[#1c241e] border border-[#e5e1d7] hover:bg-[#f3f1ea]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-3 flex items-center gap-2 border-t border-[#e5e1d7] pt-3">
              <Link
                to="/contact"
                onClick={closeMobileMenu}
                className="flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-[#244634] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1b3628]"
              >
                预约参观
              </Link>
              <a
                href={`tel:${siteConfig.contact.phoneRaw}`}
                onClick={closeMobileMenu}
                className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#e5e1d7] bg-white px-4 py-2.5 text-sm font-medium text-[#244634] tabular-nums"
              >
                {siteConfig.contact.phone}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
