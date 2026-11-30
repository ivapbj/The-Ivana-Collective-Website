import React from "react";
import { Link } from "../context/NavigationContext";
import SeoMeta from "../components/SeoMeta";
import { ArrowRight } from "lucide-react";

const services = [
  { id: "web-design", title: "Website Design & Development", description: "A responsive website built around your business, from a new site or landing page to a redesign or migration.", items: "Custom websites · WordPress · Redesigns · Bilingual websites", price: "Website projects start at $1,800", href: "/services/web-design", action: "View Website Services" },
  { id: "ecommerce", title: "E-Commerce Development", description: "Give customers a straightforward way to browse and buy, with a store tailored to your products and operations.", items: "WooCommerce · Product catalogs · Payments · Shipping and inventory", price: "Online stores start at $1,999", href: "/services/ecommerce-websites", action: "View E-Commerce Services" },
  { id: "custom-technology", title: "Custom Software & AI", description: "Connect the tools you use and build software around the way your business works.", items: "Dashboards · Portals · Automation · API integrations · AI tools · Custom plugins", price: "Custom project quote", href: "/services/custom-business-systems", action: "Explore Custom Technology" },
  { id: "seo", title: "SEO & Google Ads", description: "Improve your visibility in organic search and explore paid advertising for your business. Ad spend is separate from management fees.", items: "Local and technical SEO · Google Business Profile · Search Console · Google Ads", price: "Pricing based on your needs", href: "/services/seo", action: "View SEO Services" },
  { id: "content-growth", title: "Social Media & Email Marketing", description: "Keep your business visible with content and email campaigns that sound like your brand.", items: "Instagram carousels · Facebook and TikTok content · Short-form video · Email campaigns", price: "Explore current packages", href: "/services/content-growth", action: "View Marketing Services" },
  { id: "maintenance", title: "Website Maintenance & Support", description: "Keep your site running with updates, backups and technical support. Additional development is scoped separately.", items: "Updates · Backups · Security checks · Troubleshooting · Ongoing support", price: "View available plans", href: "/services/website-maintenance", action: "View Maintenance Plans" },
];

export default function ServicesOverview({ onScheduleCall }: { onScheduleCall: () => void }) {
  return <main className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-8">
    <SeoMeta title="Website Development, SEO & Business Technology Services" description="Explore website design, e-commerce, custom software, SEO, marketing and ongoing support from The Ivana Collective." canonicalPath="/services" schema={{"@context":"https://schema.org","@type":"Service",name:"Website, Google and Social Media Help",provider:{"@type":"ProfessionalService",name:"The Ivana Collective"},description:"Practical help with websites, Google search, social media and ongoing website care.",areaServed:"US"}} breadcrumbs={[{name:"Home",item:"/"},{name:"Services",item:"/services"}]} />
    <div className="mb-14 max-w-4xl">
      <p className="font-mono uppercase tracking-widest text-[#B9D8CE]">How we can help</p>
      <h1 className="mt-4 font-serif text-[clamp(2.25rem,5vw,3rem)] leading-tight">Everything Your Business Needs to Grow Online</h1>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#D4DEDA]">From professional websites to custom technology and digital marketing, choose the services that support your business today and grow with you tomorrow.</p>
    </div>
    <div className="grid gap-5 md:grid-cols-2">
      {services.map(service => <section id={service.id} key={service.id} className="min-w-0 scroll-mt-28 rounded-3xl border border-white/10 bg-[#0D2623]/70 p-6 sm:p-8 flex flex-col items-start gap-4">
        <h2 className="font-serif text-3xl leading-tight">{service.title}</h2>
        <p className="text-base leading-relaxed text-[#B8C6C1]">{service.description}</p>
        <p className="text-base leading-relaxed text-[#B8C6C1]">{service.items}</p>
        <p className="font-semibold text-[#B9D8CE]">{service.price}</p>
        <Link href={service.href} className="service-card-link mt-auto inline-flex min-h-11 max-w-full items-center gap-2 font-semibold text-[#F4F5F1] underline underline-offset-4">{service.action}<ArrowRight size={18} aria-hidden="true" /></Link>
      </section>)}
    </div>
    <div className="mt-14 rounded-3xl border border-white/10 bg-[#0A2C28]/60 p-6 text-center sm:p-10">
      <h2 className="font-serif text-3xl">Not sure where to start?</h2>
      <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#D4DEDA]">Tell me about your business and we can talk through your next step.</p>
      <button type="button" onClick={onScheduleCall} className="mt-6 min-h-11 rounded-lg bg-[#F4F5F1] px-6 py-3 font-semibold text-[#061C1A]">Schedule a Free Call</button>
    </div>
  </main>;
}
