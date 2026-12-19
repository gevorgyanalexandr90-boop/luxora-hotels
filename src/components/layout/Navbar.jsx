import { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, CalendarCheck, ChevronDown, Search, Home, Tag, LayoutDashboard } from 'lucide-react';
import Logo from './Logo';
import Button from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import useClickOutside from '../../hooks/useClickOutside';
import { cn, initials } from '../../utils/helpers';

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/search', label: 'Hotels', icon: Search },
  { to: '/search?deals=1', label: 'Offers', icon: Tag },
];

export default function Navbar() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  useClickOutside(menuRef, () => setMenuOpen(false), menuOpen);

  const transparent = pathname === '/' && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [pathname, search]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (link) => {
    if (link.to === '/search?deals=1') return pathname === '/search' && search.includes('deals=1');
    if (link.to === '/search') return pathname === '/search' && !search.includes('deals=1');
    return pathname === link.to;
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        transparent ? 'bg-transparent py-5' : 'border-b border-ink-100 bg-white/90 py-3 shadow-sm backdrop-blur-lg',
      )}
    >
      <nav className="container-lux flex items-center justify-between">
        <Logo light={transparent} />

        <div className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={cn(
                'link-underline text-sm font-medium transition-colors',
                transparent ? 'text-white/85 hover:text-white' : 'text-ink-600 hover:text-ink-900',
                isActive(link) && (transparent ? 'text-white after:w-full' : 'text-ink-900 after:w-full'),
              )}
            >
              {link.label}
            </NavLink>
          ))}
          {user && (
            <NavLink
              to="/dashboard"
              className={cn(
                'link-underline text-sm font-medium transition-colors',
                transparent ? 'text-white/85 hover:text-white' : 'text-ink-600 hover:text-ink-900',
                pathname === '/dashboard' && 'text-ink-900 after:w-full',
              )}
            >
              My Trips
            </NavLink>
          )}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className={cn(
                  'flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3 transition',
                  transparent ? 'bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20' : 'bg-ink-50 text-ink-900 hover:bg-ink-100',
                )}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500 text-xs font-bold text-ink-950">
                  {initials(user.name)}
                </span>
                <span className="max-w-[120px] truncate text-sm font-semibold">{user.name.split(' ')[0]}</span>
                <ChevronDown className={cn('h-4 w-4 transition', menuOpen && 'rotate-180')} />
              </button>
              {menuOpen && (
                <div role="menu" className="absolute right-0 mt-3 w-60 animate-fade-up overflow-hidden rounded-2xl border border-ink-100 bg-white py-2 shadow-luxe">
                  <div className="border-b border-ink-100 px-4 pb-3 pt-1">
                    <p className="truncate text-sm font-semibold text-ink-900">{user.name}</p>
                    <p className="truncate text-xs text-ink-500">{user.email}</p>
                  </div>
                  <Link role="menuitem" to="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm text-ink-700 hover:bg-ink-50">
                    <CalendarCheck className="h-4 w-4" /> My reservations
                  </Link>
                  <Link role="menuitem" to="/dashboard?tab=profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-ink-700 hover:bg-ink-50">
                    <User className="h-4 w-4" /> Profile
                  </Link>
                  <button role="menuitem" onClick={handleLogout} className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
                    <LogOut className="h-4 w-4" /> Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/auth"
                className={cn('text-sm font-semibold transition', transparent ? 'text-white hover:text-gold-300' : 'text-ink-700 hover:text-ink-900')}
              >
                Sign in
              </Link>
              <Button to="/auth?mode=register" variant={transparent ? 'gold' : 'primary'} size="sm">
                Create account
              </Button>
            </>
          )}
        </div>

        <button
          onClick={() => setMobileOpen((o) => !o)}
          className={cn('rounded-full p-2 md:hidden', transparent ? 'text-white' : 'text-ink-900')}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[61px] z-40 animate-fade-in overflow-y-auto bg-white md:hidden">
          <div className="container-lux flex flex-col gap-1 py-6">
            {NAV_LINKS.map(({ to, label, icon: Icon }) => (
              <Link key={label} to={to} className="flex items-center gap-4 rounded-xl px-3 py-4 text-lg font-medium text-ink-800 hover:bg-ink-50">
                <Icon className="h-5 w-5 text-gold-600" /> {label}
              </Link>
            ))}
            {user && (
              <Link to="/dashboard" className="flex items-center gap-4 rounded-xl px-3 py-4 text-lg font-medium text-ink-800 hover:bg-ink-50">
                <LayoutDashboard className="h-5 w-5 text-gold-600" /> My Trips
              </Link>
            )}
            <div className="my-4 h-px bg-ink-100" />
            {user ? (
              <>
                <div className="flex items-center gap-3 px-3 py-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-ink-950">{initials(user.name)}</span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink-900">{user.name}</p>
                    <p className="truncate text-sm text-ink-500">{user.email}</p>
                  </div>
                </div>
                <Button variant="outline" onClick={handleLogout} className="mt-4 w-full">
                  <LogOut className="h-4 w-4" /> Sign out
                </Button>
              </>
            ) : (
              <div className="flex flex-col gap-3">
                <Button to="/auth" variant="outline" className="w-full">Sign in</Button>
                <Button to="/auth?mode=register" className="w-full">Create account</Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
