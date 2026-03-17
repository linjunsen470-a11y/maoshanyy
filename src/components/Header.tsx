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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span
              className={`text-xl lg:text-2xl font-semibold transition-colors ${
                isScrolled ? 'text-[#1A1A1A]' : 'text-white'
              }`}
            >
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-[#2D5A45] ${
                  isActive(item.href)
                    ? 'text-[#2D5A45]'
                    : isScrolled
                    ? 'text-[#1A1A1A]'
                    : 'text-white/90'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href={`tel:${siteConfig.contact.phoneRaw}`}
              className={`flex items-center space-x-2 text-sm transition-colors ${
                isScrolled ? 'text-[#1A1A1A]' : 'text-white'
              }`}
            >
              <Phone className="w-4 h-4" />
              <span>{siteConfig.contact.phone}</span>
            </a>
            <Button
              asChild
              className="bg-[#2D5A45] hover:bg-[#234a38] text-white"
            >
              <Link to="/contact">预约咨询</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X
                className={`w-6 h-6 ${
                  isScrolled ? 'text-[#1A1A1A]' : 'text-white'
                }`}
              />
            ) : (
              <Menu
                className={`w-6 h-6 ${
                  isScrolled ? 'text-[#1A1A1A]' : 'text-white'
                }`}
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <nav className="flex flex-col py-4">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`px-4 py-3 text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? 'text-[#2D5A45] bg-[#E8F0E9]'
                    : 'text-[#1A1A1A] hover:bg-gray-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="px-4 py-3 border-t mt-2">
              <a
                href={`tel:${siteConfig.contact.phoneRaw}`}
                className="flex items-center space-x-2 text-sm text-[#1A1A1A]"
              >
                <Phone className="w-4 h-4" />
                <span>{siteConfig.contact.phone}</span>
              </a>
            </div>
            <div className="px-4 py-3">
              <Button
                asChild
                className="w-full bg-[#2D5A45] hover:bg-[#234a38] text-white"
              >
                <Link to="/contact">预约咨询</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
