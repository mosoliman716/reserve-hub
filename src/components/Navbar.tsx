import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CalendarDays, Menu, X, User, Settings, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  user?: {
    name: string;
    role: 'user' | 'admin';
  } | null;
  onLogout?: () => void;
}

export const Navbar = ({ user, onLogout }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const handleAuthAction = () => {
    if (user) {
      onLogout?.();
    } else {
      navigate('/login');
    }
  };

  const publicLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About' },
  ];

  const userLinks: Array<{ href: string; label: string; icon?: LucideIcon }> = [
    { href: '/user', label: 'Dashboard', icon: User },
    { href: '/user/bookings', label: 'My Bookings' },
  ];

  const adminLinks: Array<{ href: string; label: string; icon?: LucideIcon }> = [
    { href: '/admin', label: 'Admin Dashboard', icon: Settings },
    { href: '/admin/services', label: 'Services' },
  ];

  const getNavigationLinks = () => {
    if (!user) return publicLinks;
    return user.role === 'admin' ? adminLinks : userLinks;
  };

  return (
    <nav className="bg-card/80 backdrop-blur-md border-b border-border shadow-card sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-2 text-primary font-bold text-xl hover:text-primary-glow transition-colors"
          >
            <CalendarDays className="h-8 w-8" />
            <span>ReserveHub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              {getNavigationLinks().map((link) => {
                const Icon = 'icon' in link ? link.icon as LucideIcon : null;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={cn(
                      "flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      isActive(link.href)
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                    )}
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Auth Section */}
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-muted-foreground">
                    Welcome, <span className="font-medium text-foreground">{user.name}</span>
                  </span>
                  <Button variant="outline" size="sm" onClick={handleAuthAction}>
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" asChild>
                    <Link to="/login">Login</Link>
                  </Button>
                  <Button variant="hero" asChild>
                    <Link to="/register">Sign Up</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col space-y-2">
              {getNavigationLinks().map((link) => {
                const Icon = 'icon' in link ? link.icon as LucideIcon : null;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={cn(
                      "flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      isActive(link.href)
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                    <span>{link.label}</span>
                  </Link>
                );
              })}
              
              <div className="pt-4 border-t border-border mt-4">
                {user ? (
                  <div className="space-y-2">
                    <p className="px-3 text-sm text-muted-foreground">
                      Welcome, <span className="font-medium text-foreground">{user.name}</span>
                    </p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full"
                      onClick={() => {
                        handleAuthAction();
                        setIsOpen(false);
                      }}
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Button variant="ghost" className="w-full" asChild>
                      <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
                    </Button>
                    <Button variant="hero" className="w-full" asChild>
                      <Link to="/register" onClick={() => setIsOpen(false)}>Sign Up</Link>
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};