import { Link, useLocation } from 'react-router-dom';
import { Flame, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const navItems = [
  { path: '/', label: '首页' },
  { path: '/explore', label: '探索藏品' },
  { path: '/workshop', label: '工坊体验' },
];

export default function Header() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-clay-50/95 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <Flame className="w-8 h-8 text-ochre-500 transition-transform duration-300 group-hover:scale-110" />
          <div className="flex flex-col">
            <span className="font-serif text-xl font-semibold text-clay-700 tracking-wider">
              窑火传薪
            </span>
            <span className="text-xs text-clay-500 tracking-widest">
              KILN FIRE HERITAGE
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`relative text-sm tracking-wider transition-colors duration-300 ${
                location.pathname === item.path
                  ? 'text-clay-700 font-medium'
                  : 'text-ink-600 hover:text-clay-700'
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-2 left-0 h-px bg-clay-700 transition-all duration-300 ${
                  location.pathname === item.path ? 'w-full' : 'w-0'
                }`}
              />
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden text-clay-700 p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="菜单"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-clay-50/98 backdrop-blur-md border-t border-clay-100 animate-fade-in">
          <nav className="container mx-auto px-6 py-6 flex flex-col gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-base py-2 border-b border-clay-100 ${
                  location.pathname === item.path
                    ? 'text-clay-700 font-medium'
                    : 'text-ink-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
