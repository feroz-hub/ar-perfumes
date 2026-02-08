import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { navLinks, socialLinks } from "../data/mock";
import { Separator } from "./ui/separator";

export const Footer = () => {
  const socialIcons = {
    Instagram: Instagram,
    Facebook: Facebook,
    Twitter: Twitter,
  };

  return (
    <footer className="bg-[#0B0B0B] border-t border-[rgba(201,162,77,0.08)] pt-20 pb-10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-16">
          {/* Brand */}
          <div>
            <Link
              to="/"
              className="font-playfair text-xl tracking-[0.3em] text-[#C9A24D] inline-block"
            >
              AR PERFUME
            </Link>
            <p className="mt-5 text-[#f5f0e8]/40 text-sm leading-relaxed max-w-[280px] font-inter">
              Crafted for those who value identity, elegance, and timeless
              luxury. Each fragrance tells a story.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[#f5f0e8]/70 text-xs tracking-[0.3em] uppercase mb-7 font-inter">
              Navigate
            </h4>
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-[#f5f0e8]/40 text-sm font-inter hover:text-[#C9A24D] transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-[#f5f0e8]/70 text-xs tracking-[0.3em] uppercase mb-7 font-inter">
              Connect
            </h4>
            <div className="flex gap-5">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.label];
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    className="text-[#f5f0e8]/30 hover:text-[#C9A24D] transition-colors duration-300"
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </a>
                );
              })}
            </div>
            <p className="mt-6 text-[#f5f0e8]/30 text-sm font-inter">
              info@arperfume.com
            </p>
          </div>
        </div>

        <Separator className="bg-[rgba(201,162,77,0.08)]" />

        <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[#f5f0e8]/20 text-xs tracking-wider font-inter">
            &copy; {new Date().getFullYear()} AR Perfume. All rights reserved.
          </p>
          <p className="text-[#f5f0e8]/20 text-xs tracking-wider font-inter">
            Luxury Fragrances &mdash; Crafted with Passion
          </p>
        </div>
      </div>
    </footer>
  );
};
