import React from "react";
import { Link } from "../context/NavigationContext";

type Props = { title: string; price: string; description: string; details: string[]; onScheduleCall: () => void };
export default function ServicePricing({ title, price, description, details, onScheduleCall }: Props) {
  return <section id="service-pricing" aria-labelledby="service-pricing-title" className="scroll-mt-28 border-t border-white/10 py-14">
    <h2 id="service-pricing-title" className="font-serif text-3xl text-[#F4F5F1] md:text-4xl">Pricing and what to expect</h2>
    <article className="mt-7 max-w-4xl rounded-2xl border border-white/10 bg-[#0D2623]/70 p-6 sm:p-8">
      <h3 className="font-serif text-2xl text-[#F4F5F1]">{title}</h3>
      <p className="mt-3 font-serif text-3xl text-[#F4F5F1]">{price}</p>
      <p className="mt-4 text-base leading-relaxed text-[#B8C6C1]">{description}</p>
      <ul className="mt-5 space-y-3 text-base leading-relaxed text-[#B8C6C1]">{details.map(detail=><li key={detail}>• {detail}</li>)}</ul>
      <div className="mt-7 flex flex-wrap gap-4"><button type="button" onClick={onScheduleCall} className="min-h-12 rounded-lg bg-[#B9D8CE] px-6 py-3 font-semibold text-[#061C1A]">Discuss your project</button><Link href="/pricing" className="inline-flex min-h-12 items-center text-[#B9D8CE] underline underline-offset-4">View pricing overview</Link></div>
    </article>
  </section>;
}
