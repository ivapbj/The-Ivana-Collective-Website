import React from "react";
import { Mail, MapPin, ArrowUp, Calendar, Instagram, Facebook, FileText, SearchCheck } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

interface FooterProps {
  onScheduleCall: () => void;
}

export default function Footer({ onScheduleCall }: FooterProps) {
  const { currentPath, navigate } = useNavigation();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (id: string, path: string) => {
    if (currentPath === "/") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    navigate(path);
  };

  return (
    <footer id="footer" className="relative bg-[#041211] border-t border-white/5 pt-20 pb-10 overflow-hidden">
      {/* Decorative ambient background glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-t from-[#123B35]/15 to-transparent rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16 border-b border-white/5">
          
          {/* Column 1: Brand & Statement */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl tracking-widest text-[#F4F5F1]">
              THE IVANA COLLECTIVE
            </h3>
            <p className="text-sm text-[#B8C6C1] leading-relaxed max-w-xs">
              Websites, Google help, and social media support for small businesses that want to look great online and make it easier for customers to find them.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/theivanacollective/" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Instagram"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-[#B8C6C1] hover:text-[#B9D8CE] hover:border-[#B9D8CE]/40 transition-colors"
                id="social-link-instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://www.facebook.com/profile.php?id=61571300805986" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Facebook"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-[#B8C6C1] hover:text-[#B9D8CE] hover:border-[#B9D8CE]/40 transition-colors"
                id="social-link-facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://www.tiktok.com/@theivanacollective" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="TikTok"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-[#B8C6C1] hover:text-[#B9D8CE] hover:border-[#B9D8CE]/40 transition-colors"
                id="social-link-tiktok"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.85.12V9.41a6.33 6.33 0 0 0-.85-.06A6.34 6.34 0 0 0 3 15.69a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V9.06a8.16 8.16 0 0 0 4.91 1.63V7.24a4.83 4.83 0 0 1-1-.55z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="font-mono text-[10px] tracking-widest uppercase text-[#7CA99B] mb-6">
              SERVICES
            </h4>
            <ul className="space-y-4">
              {[
                { label: "Website Design", id: "services", path: "/services" },
                { label: "Google & Local Search Help", id: "services", path: "/services" },
                { label: "Website Updates & Care", id: "maintenance", path: "/services/website-maintenance" },
                { label: "Website Redesign", id: "redesign", path: "/services/website-redesign" },
                { label: "Custom Business Systems", id: "custom-systems", path: "/services/custom-business-systems" },
                { label: "Business Automation", id: "business-automation", path: "/services/business-automation" },
                { label: "WordPress Development", id: "wordpress-development", path: "/services/wordpress-development" },
                { label: "WooCommerce Development", id: "woocommerce-development", path: "/services/woocommerce-development" },
                { label: "E-commerce Websites", id: "ecommerce-websites", path: "/services/ecommerce-websites" },
                { label: "Beauty & Wellness Websites", id: "beauty-wellness", path: "/industries/beauty-wellness" },
                { label: "Massachusetts Web Design", id: "massachusetts", path: "/locations/massachusetts" },
                { label: "Connecticut Web Design", id: "connecticut", path: "/locations/connecticut" },
                { label: "New England Web Development", id: "new-england", path: "/locations/new-england" },
                { label: "Springfield, MA Web Design", id: "springfield-web-design", path: "/locations/springfield-ma-web-design" },
                { label: "Western MA WordPress Developer", id: "western-ma-wordpress", path: "/locations/western-ma-wordpress-developer" },
                { label: "WordPress or Custom Website Guide", id: "platform-guide", path: "/guides/wordpress-vs-custom-website" },
                { label: "Wilbraham, MA Web Design", id: "wilbraham-town", path: "/locations/wilbraham-ma-web-design" },
                { label: "East Longmeadow, MA Web Design", id: "east-longmeadow-town", path: "/locations/east-longmeadow-ma-web-design" },
                { label: "Longmeadow, MA Web Design", id: "longmeadow-town", path: "/locations/longmeadow-ma-web-design" },
                { label: "Enfield, CT Web Design", id: "enfield-town", path: "/locations/enfield-ct-web-design" },
                { label: "Property Management Websites", id: "property", path: "/industries/property-management" },
                { label: "Custom Auction Platforms", id: "auctions", path: "/industries/auction-platforms" },
                { label: "Social Media Management & Pricing", id: "social-media", path: "/services/social-media" },
                { label: "Content & Email Support", id: "services", path: "/services" }
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.path}
                    onClick={(event) => { event.preventDefault(); handleLinkClick(link.id, link.path); }}
                    className="text-sm text-[#B8C6C1] hover:text-[#B9D8CE] transition-colors focus:outline-none cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="font-mono text-[10px] tracking-widest uppercase text-[#7CA99B] mb-6">
              COMPANY
            </h4>
            <ul className="space-y-4">
              {[
                { label: "Services Portfolio", id: "services", path: "/services" },
                { label: "Selected Case Studies", id: "work", path: "/work" },
                { label: "Pricing & Growth Packages", id: "pricing", path: "/pricing" },
                { label: "Boutique Philosophy", id: "about", path: "/about" },
                { label: "Get in Touch", id: "contact", path: "/contact" }
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.path}
                    onClick={(event) => { event.preventDefault(); handleLinkClick(link.id, link.path); }}
                    className="text-sm text-[#B8C6C1] hover:text-[#B9D8CE] transition-colors focus:outline-none cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Access */}
          <div className="space-y-6">
            <h4 className="font-mono text-[10px] tracking-widest uppercase text-[#7CA99B]">
              ENGAGE
            </h4>
            <div className="space-y-4 text-sm text-[#B8C6C1]">
              <div className="flex items-start space-x-3">
                <Mail className="w-4 h-4 mt-0.5 text-[#7CA99B]" />
                <a href="mailto:theivanacollective@gmail.com" className="hover:text-[#B9D8CE] transition-colors font-mono text-xs">
                  theivanacollective@gmail.com
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 mt-0.5 text-[#7CA99B]" />
                <span>Boutique Remote agency. Servicing globally with localized SEO focus.</span>
              </div>
            </div>
            <a
              href="/website-check"
              onClick={(event) => { event.preventDefault(); navigate("/website-check"); }}
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-lg font-mono text-[10px] uppercase tracking-wider font-semibold bg-[#F4F5F1] text-[#061C1A] hover:bg-[#B9D8CE] border border-[#F4F5F1] transition-all duration-200 cursor-pointer shadow-md"
              id="footer-cta-website-check"
            >
              <SearchCheck className="w-3.5 h-3.5" />
              <span>Get My Free Website Check</span>
            </a>
            <button
              onClick={onScheduleCall}
              className="
                w-full flex items-center justify-center space-x-2 py-3 rounded-lg font-mono text-[10px] uppercase tracking-wider font-semibold
                bg-[#123B35] text-[#F4F5F1] hover:bg-[#B9D8CE] hover:text-[#061C1A]
                border border-[#B9D8CE]/25 transition-all duration-200 cursor-pointer shadow-md
              "
              id="footer-cta-booking"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Schedule a Strategy Call</span>
            </button>
          </div>
        </div>

        {/* Big Wordmark Detail - Architectural Backing */}
        <div className="relative py-8 select-none pointer-events-none text-center">
          <h2 className="
            font-serif text-[4vw] sm:text-[6vw] md:text-[8vw] lg:text-[10vw] font-bold text-center 
            tracking-wider text-white/[0.015] leading-none select-none uppercase
          ">
            THE IVANA COLLECTIVE
          </h2>
        </div>

        {/* Bottom copyright & disclosures */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-[11px] font-mono text-[#B8C6C1]/40 space-y-4 md:space-y-0">
          <div className="flex flex-wrap justify-center md:justify-start gap-6">
            <span>&copy; {new Date().getFullYear()} The Ivana Collective. All rights reserved.</span>
            <span className="flex items-center gap-1">
              <FileText className="w-3 h-3" />
              Built with accessibility in mind
            </span>
          </div>
          
          <div className="flex items-center space-x-6">
            <button className="hover:text-[#B9D8CE] transition-colors focus:outline-none">Privacy Policy</button>
            <button className="hover:text-[#B9D8CE] transition-colors focus:outline-none">Terms & Conditions</button>
            <button 
              onClick={handleScrollToTop}
              className="flex items-center space-x-1 hover:text-[#B9D8CE] transition-colors focus:outline-none group cursor-pointer"
              id="back-to-top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
