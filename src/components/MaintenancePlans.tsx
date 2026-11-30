import React from "react";
import { BOOKING_CALENDAR_URL } from "../data";

const groups = [
  {
    title: "Basic / AI-built website care",
    intro: "For websites built with a website builder or similar platform. Hosting and any third-party subscriptions are confirmed in your agreement.",
    plans: [
      {name:"Care",price:"$149",features:["Up to 2 small website updates per month", "Text and image changes", "Form, mobile, SEO and accessibility checks", "Basic troubleshooting and email support"]},
      {name:"Growth",price:"$199",features:["Up to 4 website updates per month", "A section or page update", "Local SEO and Google Business Profile guidance", "Social links, promotional update and a short report"]},
      {name:"Content + Product",price:"$299",features:["Up to 8 product edits or uploads", "A blog or SEO content section", "Landing page, promotional or seasonal updates", "Content refresh and priority email support"]},
    ],
  },
  {
    title: "WordPress website care",
    intro: "For WordPress websites that need ongoing updates and support. Hosting and any additional services are confirmed in your agreement.",
    plans: [
      {name:"WordPress Care",price:"$149",features:["Up to 2 small website edits per month", "Plugin and theme checks", "Backup, form, broken-link, mobile and accessibility checks", "SEO review and email support"]},
      {name:"WordPress Growth",price:"$249",features:["Up to 4 website updates per month", "Metadata and image alt-text updates", "Google Search Console review", "A section improvement and report"]},
      {name:"WordPress Visibility + Content",price:"$399",features:["A blog or service/location SEO page", "Up to 10 product edits", "Google Business Profile and keyword support", "Conversion suggestions, report and quarterly review"]},
    ],
  },
];

function PlanCard({name,price,features,note}:{name:string;price:string;features:string[];note?:string}) {
  return <article className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-[#0D2623]/70 p-6 sm:p-7"><h4 className="font-serif text-2xl text-[#F4F5F1]">{name}</h4><p className="mt-4 font-serif text-3xl text-[#F4F5F1]">{price}<span className="font-sans text-base font-normal"> / month</span></p>{note && <p className="mt-3 text-base leading-relaxed text-[#B8C6C1]">{note}</p>}<ul className="mt-5 space-y-3 text-base leading-relaxed text-[#B8C6C1]">{features.map(feature=><li key={feature}>• {feature}</li>)}</ul><a href={BOOKING_CALENDAR_URL} target="_blank" rel="noreferrer" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#B9D8CE] px-5 py-3 text-center font-semibold text-[#061C1A]">Discuss this plan</a></article>;
}

export default function MaintenancePlans() {
  return <section id="maintenance-plans" aria-labelledby="maintenance-plans-heading" className="scroll-mt-28 border-t border-white/10 py-14">
    <h2 id="maintenance-plans-heading" className="font-serif text-3xl text-[#F4F5F1] md:text-4xl">Website maintenance plans</h2>
    <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#E0EBE5]">Choose the level of care that fits your website and the support you need. We’ll confirm the scope, platform and any additional costs in your agreement.</p>
    <div className="mt-8 max-w-3xl"><PlanCard name="Essential WordPress Care" price="$99" note="For one standard WordPress website, with managed hosting included." features={["Managed hosting and SSL", "WordPress core, theme and plugin updates", "Scheduled backups and basic security and malware monitoring", "Uptime monitoring, monthly health checks and maintenance email support"]} /></div>
    <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#E0EBE5]">Essential care does not include content edits, new pages, design, SEO or social media, premium licenses, domain or email renewals, malware cleanup, complex repairs or custom development.</p>
    {groups.map(group=><div key={group.title} className="mt-14"><h3 className="font-serif text-3xl text-[#F4F5F1]">{group.title}</h3><p className="mt-3 max-w-3xl text-base leading-relaxed text-[#E0EBE5]">{group.intro}</p><div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{group.plans.map(plan=><div key={plan.name}><PlanCard {...plan} /></div>)}</div></div>)}
    <div className="mt-10 rounded-2xl border border-white/10 bg-[#0D2623]/70 p-6 sm:p-8"><h3 className="font-serif text-2xl text-[#F4F5F1]">Online stores and complex websites</h3><p className="mt-4 max-w-3xl text-base leading-relaxed text-[#B8C6C1]">WooCommerce stores, booking systems, auctions and business-critical integrations may need a custom support plan. We’ll review your website and provide a separate quote for the coverage it needs.</p><a href={BOOKING_CALENDAR_URL} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center font-semibold text-[#B9D8CE] underline underline-offset-4">Ask about custom support</a></div>
  </section>;
}
