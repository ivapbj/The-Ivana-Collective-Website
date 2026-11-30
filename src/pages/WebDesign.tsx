import React from "react";
import { Link } from "../context/NavigationContext";
import SeoMeta from "../components/SeoMeta";
import ServicePricing from "../components/ServicePricing";

const services = [
  ["Business and service websites", "Explain what you do, build trust and make it easy for customers to get in touch or book."],
  ["Custom-coded websites", "A tailored website built around your brand, content and the functionality your business needs."],
  ["WordPress websites", "A flexible website that can support editable content, familiar tools and custom features."],
  ["Redesigns and migrations", "Improve an existing site while planning for useful content, working links, integrations and search visibility."],
  ["Bilingual websites", "Help English- and Spanish-speaking customers understand your services and take the next step."],
  ["Landing pages", "A focused page for a service, campaign or specific customer action."],
];
export default function WebDesign({onScheduleCall}:{onScheduleCall:()=>void}) {
  return <main className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-8">
    <SeoMeta title="Website Design and Development Services" description="Explore custom-coded and WordPress websites, redesigns, landing pages and bilingual website development for your business." canonicalPath="/services/web-design" schema={{"@context":"https://schema.org","@type":"Service",name:"Website Design and Development",provider:{"@type":"ProfessionalService",name:"The Ivana Collective"},areaServed:"US"}} breadcrumbs={[{name:"Home",item:"/"},{name:"Services",item:"/services"},{name:"Website Design",item:"/services/web-design"}]} />
    <header className="mb-14 max-w-4xl"><Link href="/services" className="inline-flex min-h-11 items-center text-[#B9D8CE] underline underline-offset-4">← All services</Link><h1 className="mt-5 font-serif text-[clamp(2.25rem,5vw,3.5rem)] leading-tight text-[#F4F5F1]">A website built around your business.</h1><p className="mt-6 text-base leading-relaxed text-[#E0EBE5]">From your first business website to a custom-coded experience, I design and develop responsive websites that help customers understand your services and reach you.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/website-generator" className="inline-flex min-h-12 items-center rounded-xl bg-[#B9D8CE] px-6 py-3 font-semibold text-[#061C1A]">Create a free website preview</Link><a href="#service-pricing" className="inline-flex min-h-12 items-center rounded-xl border border-[#B9D8CE] px-6 py-3 font-semibold text-[#F4F5F1]">See pricing</a></div></header>
    <section className="border-t border-white/10 py-14"><h2 className="font-serif text-3xl text-[#F4F5F1]">Website services</h2><div className="mt-8 grid gap-5 md:grid-cols-2">{services.map(([title,copy])=><article key={title} className="rounded-2xl border border-white/10 bg-[#0D2623]/70 p-6 sm:p-8"><h3 className="font-serif text-2xl text-[#F4F5F1]">{title}</h3><p className="mt-3 text-base leading-relaxed text-[#B8C6C1]">{copy}</p></article>)}</div></section>
    <ServicePricing title="Business website development" price="From $1,800 · one-time project" description="The exact investment depends on your pages, content, functionality and integrations. Your written proposal confirms the price and scope." details={["Landing pages start at $250", "Custom development is listed at $250 per page where applicable; the final project scope is confirmed in writing", "Hosting, subscriptions, integrations and ongoing care are identified separately in your proposal"]} onScheduleCall={onScheduleCall} />
    <p className="text-base leading-relaxed text-[#E0EBE5]">Need an online store? <Link href="/services/ecommerce-websites" className="underline underline-offset-4">Explore e-commerce development</Link>. Need software or a client portal? <Link href="/services/custom-business-systems" className="underline underline-offset-4">Explore custom business systems</Link>.</p>
  </main>;
}
