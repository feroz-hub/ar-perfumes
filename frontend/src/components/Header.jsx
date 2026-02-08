import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import { navLinks } from "../data/mock";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0B0B0B]/95 backdrop-blur-md border-b border-[rgba(201,162,77,0.12)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className="font-playfair text-xl md:text-2xl tracking-[0.3em] text-[#C9A24D] hover:opacity-80 transition-opacity duration-300"
          >
            AR PERFUME
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-underline text-[13px] tracking-[0.2em] uppercase font-inter transition-colors duration-300 ${
                  location.pathname === link.path
                    ? "text-[#C9A24D] active"
                    : "text-[#f5f0e8]/60 hover:text-[#C9A24D]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Utilities */}
          <div className="flex items-center gap-5">
            <button
              className="text-[#f5f0e8]/50 hover:text-[#C9A24D] transition-colors duration-300"
              aria-label="Search"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>
            <button
              className="text-[#f5f0e8]/50 hover:text-[#C9A24D] transition-colors duration-300"
              aria-label="Cart"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
            </button>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden text-[#f5f0e8]/60 hover:text-[#C9A24D] transition-colors duration-300"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[100] transition-opacity duration-500 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        {/* Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-[280px] bg-[#0B0B0B] border-l border-[rgba(201,162,77,0.12)] transition-transform duration-500 ease-[cubic-bezier(0.645,0.045,0.355,1)] ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-end p-6">
            <button
              onClick={() => setMobileOpen(false)}
              className="text-[#f5f0e8]/60 hover:text-[#C9A24D] transition-colors"
              aria-label="Close menu"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex flex-col gap-8 px-8 mt-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`text-base tracking-[0.2em] uppercase font-inter transition-colors duration-300 ${
                  location.pathname === link.path
                    ? "text-[#C9A24D]"
                    : "text-[#f5f0e8]/50 hover:text-[#C9A24D]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="absolute bottom-12 left-8">
            <p className="font-playfair text-sm tracking-[0.3em] text-[#C9A24D]/40">
              AR PERFUME
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
