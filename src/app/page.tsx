"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ShotOfWhimsyStorybook() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", session: "" });

  const marqRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: marqRef, offset: ["start end", "end start"] });
  const textX = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#221B18] selection:bg-[#C46542] selection:text-white">
      <header className="sticky top-0 z-50 border-b border-[#221B18]/10 bg-[#FAF6F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 text-[11px] uppercase tracking-[0.24em] lg:px-12">
          <a href="#" className="font-medium">Shot of Whimsy</a>
          <span className="hidden text-[#C46542] md:block">TINA RUSSELL · 127 REVIEWS · AUSTIN, TX</span>
          <a href="#book" className="border-b border-[#221B18] pb-0.5">Book Austin</a>
        </div>
      </header>

      <section className="pt-14 pb-20 lg:pt-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C46542]">4.8★ ACROSS 127 REVIEWS · AUSTIN &amp; BUDA, TX</p>
            <h1 className="font-serif mt-4 text-5xl leading-[0.98] font-normal sm:text-7xl">
              Golden Texas light &amp; <span className="italic text-[#C46542]">unscripted</span> joy.
            </h1>
            <p className="mt-6 max-w-lg text-sm leading-[1.85] text-[#221B18]/75">
              For years, Austin families and couples have trusted Tina Russell to capture weddings, maternity milestones, newborns, and senior portraits with warmth, humour, and zero stiff posing.
            </p>
            <a href="#book" className="mt-8 inline-block border border-[#221B18] bg-[#221B18] px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-[#FAF6F0] transition hover:bg-transparent hover:text-[#221B18]">
              Book a Session
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <img src="/images/hero.jpg" alt="Austin golden hour wedding" className="aspect-[3/4] w-full object-cover shadow-xl" />
            <img src="/images/editorial.jpg" alt="Austin family portrait" className="aspect-[3/4] w-full object-cover shadow-xl sm:mt-10" />
          </div>
        </div>
      </section>

      {/* Scroll-Driven Kinetic Typography Ribbon */}
      <div ref={marqRef} className="overflow-hidden border-y border-[#221B18]/12 bg-[#221B18] py-7 text-[#FAF6F0]">
        <motion.div style={{ x: textX }} className="font-serif flex gap-10 whitespace-nowrap text-3xl italic tracking-wide sm:text-5xl">
          <span>127 Five-Star Reviews</span>
          <span className="text-[#C46542]">·</span>
          <span>Austin &amp; Hill Country Weddings</span>
          <span className="text-[#C46542]">·</span>
          <span>Maternity &amp; Newborn Storytelling</span>
          <span className="text-[#C46542]">·</span>
          <span>4,000+ Texas Community</span>
        </motion.div>
      </div>

      <section id="book" className="py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C46542]">SHOTOFWHIMSY@GMAIL.COM · (512) 557-8173</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Inquire with Tina Russell</h2>
          {sent ? <p className="font-serif mt-8 border-t border-[#221B18] pt-6 text-2xl italic">Thank you, {form.name}. Tina will reply to {form.email} shortly.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 grid gap-8 sm:grid-cols-2">
              <input required type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border-b border-[#221B18]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#C46542]" />
              <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-[#221B18]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#C46542]" />
              <input type="text" placeholder="Session type & preferred month" value={form.session} onChange={(e) => setForm({ ...form, session: e.target.value })} className="border-b border-[#221B18]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#C46542] sm:col-span-2" />
              <button type="submit" className="w-fit border border-[#C46542] bg-[#C46542] px-10 py-4 text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-transparent hover:text-[#C46542]">Send Inquiry</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
