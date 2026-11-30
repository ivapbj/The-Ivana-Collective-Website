import React from "react";
import { ArrowRight } from "lucide-react";
import SeoMeta from "../components/SeoMeta";
import { Link } from "../context/NavigationContext";
import PortfolioShowcase from "../components/PortfolioShowcase";
import StylePreviewSection from "../components/StylePreviewSection";
import "./Home.css";

export default function ConciseHome({ onScheduleCall }: { onScheduleCall: () => void }) {
  return <div className="home-page">
    <div className="home-forest" aria-hidden="true" />
    <div className="home-shade" aria-hidden="true" />
    <SeoMeta title="Custom Web Designer. Automated Systems for Businesses, SEO, Social Media" description="The Ivana Collective helps businesses with custom website design, automated systems, SEO and social media support." canonicalPath="/" />
    <section id="hero" className="relative z-40 min-h-[72vh] flex items-center px-5 pt-28 pb-16 overflow-hidden">
      <div className="relative z-40 max-w-4xl mx-auto w-full">
        <p className="font-mono text-xs tracking-[.2em] uppercase text-[#B9D8CE]">The Ivana Collective</p>
        <h1 className="mt-5 max-w-2xl font-serif text-[clamp(2rem,4.5vw,4rem)] leading-[.98]">Custom Websites. Intelligent Technology. Real Business Growth.</h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[#E0EBE5]">We design and develop websites, custom software, and digital growth solutions to help businesses work smarter and reach more customers.</p>
        <div className="mt-9 flex flex-col sm:flex-row gap-3">
          <Link href="/website-generator" className="inline-flex justify-center items-center gap-2 min-h-12 px-6 rounded-xl bg-[#B9D8CE] text-[#061C1A] font-semibold">Create Your Free Website Preview <ArrowRight size={17}/></Link>
          <Link href="/services" className="inline-flex justify-center items-center min-h-12 px-6 rounded-xl border border-[#B9D8CE] font-semibold">Explore Services &amp; Pricing</Link>
        </div>
      </div>
    </section>
    <StylePreviewSection onScheduleCall={onScheduleCall} />
    <div className="relative z-10 -mt-4 px-5 pb-12 text-center sm:-mt-6 sm:pb-16">
      <Link
        href="/website-check"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#DCEBE4] underline decoration-[#B9D8CE]/60 underline-offset-4 transition-colors hover:text-[#B9D8CE]"
      >
        Already have a website? Get a Free Website Check <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </div>

    <section className="relative z-10 bg-[#0D2623] px-5 py-20" aria-labelledby="home-services-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="home-services-heading" className="font-serif text-4xl">Professional Solutions. Transparent Pricing.</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#D4DEDA]">From your first website to custom business technology, explore solutions designed around your goals.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            ["Website Design & Development", "Professional websites and redesigns built for your business.", "Projects from $1,800", "/services/web-design"],
            ["E-Commerce Development", "Online stores with the features your customers need.", "Projects from $1,999", "/services/ecommerce-websites"],
            ["Custom Software & AI", "Dashboards, integrations and tools for your workflows.", "Custom project quote", "/services/custom-business-systems"],
            ["SEO & Google Ads", "Help customers find your business through search.", "Pricing based on your needs", "/services/seo"],
            ["Social Media & Email Marketing", "Branded content and email campaigns for your business.", "Explore current packages", "/services/content-growth"],
            ["Website Maintenance & Support", "Ongoing care, updates and technical help.", "View available plans", "/services/website-maintenance"],
          ].map(([title, description, price, href]) => <article key={title} className="flex min-w-0 flex-col items-start gap-4 rounded-2xl border border-white/10 bg-[#061C1A]/50 p-6">
            <h3 className="font-serif text-2xl">{title}</h3><p className="text-base leading-relaxed text-[#B8C6C1]">{description}</p><p className="font-semibold text-[#B9D8CE]">{price}</p><Link href={href} className="service-card-link mt-auto inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">Explore service <ArrowRight size={16} aria-hidden="true" /></Link>
          </article>)}
        </div>
      </div>
    </section>

    <PortfolioShowcase onScheduleCall={onScheduleCall} />

    <section className="px-5 py-20 bg-[#0D2623]"><div className="max-w-5xl mx-auto"><p className="font-mono text-xs tracking-widest text-[#7CA99B]">HOW IT WORKS</p><h2 className="font-serif text-4xl sm:text-5xl mt-4">A straightforward path from idea to launch.</h2><ol className="grid md:grid-cols-3 gap-7 mt-10">{[["01","Tell us about your business."],["02","Design and preview your website."],["03","Work with us to bring it to life."]].map(([n,text])=><li key={n} className="border-t border-[#B9D8CE]/40 pt-5"><span className="font-mono text-[#B9D8CE]">{n}</span><p className="font-serif text-2xl mt-5">{text}</p></li>)}</ol></div></section>

    <section className="px-5 py-24 text-center bg-[#061C1A]"><p className="font-mono text-xs tracking-widest text-[#7CA99B]">READY WHEN YOU ARE</p><h2 className="font-serif text-4xl sm:text-6xl mt-5">Ready to see your business online?</h2><div className="flex flex-col sm:flex-row justify-center gap-3 mt-9"><Link href="/website-generator" className="min-h-12 px-6 inline-flex justify-center items-center rounded-xl bg-[#B9D8CE] text-[#061C1A] font-semibold">Try Your Free Website Preview</Link><button onClick={onScheduleCall} className="min-h-12 px-6 rounded-xl border border-[#B9D8CE] font-semibold">Schedule a Consultation</button></div></section>
  </div>;
}
