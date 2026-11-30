"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { getProductById } from "@/lib/products-data";

const E = [0.16, 1, 0.3, 1] as const;

const CREAM  = "#F5F0E6";
const CREAM2 = "#EDE5D4";
const GREEN  = "#1A4731";
const ORANGE = "#E97316";
const INK    = "#1A1208";
const MUTED  = "#7A6B54";

type Category = "All" | "Cutlery" | "Café" | "Dairy" | "Grill";

const PRODUCTS_BY_CAT = {
  Cutlery: ["fork-160", "spoon-160", "knife-165", "spork-140", "fork-170", "fork-165-premium"],
  Café:    ["stirrer-140", "stirrer-190", "stirrer-110", "straw-8mm", "straw-6mm-wrapped"],
  Dairy:   ["scoop-95", "spoon-110", "fruit-fork-90", "chips-fork-85"],
  Grill:   ["skewer-10cm", "skewer-15cm", "skewer-21cm", "skewer-7cm", "skewer-9cm"],
} as const;

const ALL_IDS = [
  "fork-160", "spoon-160", "knife-165", "spork-140",
  "stirrer-140", "stirrer-190", "straw-8mm", "straw-6mm-wrapped",
  "scoop-95", "skewer-10cm", "skewer-15cm", "fruit-fork-90",
];

const CATS: Category[] = ["All", "Cutlery", "Café", "Dairy", "Grill"];

const AMAZON_URLS: Record<string, string> = {
  "fork-140":  "https://www.amazon.in/dp/B0HHHXTSTW",
  "spoon-140": "https://www.amazon.in/dp/B0HHHRVZD2",
  "spoon-160": "https://www.amazon.in/dp/B0HHHLCJJC",
  "knife-165": "https://www.amazon.in/dp/B0HHHSQ4D1",
  "spork-160": "https://www.amazon.in/dp/B0HHHLBJGR",
};

function ProductCard({ id, index }: { id: string; index: number }) {
  const product = getProductById(id);
  const ref     = useRef<HTMLDivElement>(null);
  const inView  = useInView(ref, { once: true, margin: "-6% 0px" });

  if (!product) return null;

  const hasAmazon = !!AMAZON_URLS[product.id];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: (index % 4) * 0.055, duration: 0.6, ease: E }}
      className="group flex flex-col overflow-hidden"
      style={{
        background:   CREAM,
        border:       "1px solid rgba(26,71,49,0.12)",
        borderRadius: "14px",
        transition:   "box-shadow 0.28s, transform 0.28s, border-color 0.28s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.boxShadow = "0 8px 32px rgba(26,71,49,0.1), 0 2px 8px rgba(26,71,49,0.06)";
        el.style.transform = "translateY(-3px)";
        el.style.borderColor = "rgba(26,71,49,0.25)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.boxShadow = "none";
        el.style.transform = "translateY(0)";
        el.style.borderColor = "rgba(26,71,49,0.12)";
      }}
    >
      {/* Image — uniform 4:3 */}
      <Link
        href={`/products?product=${encodeURIComponent(product.slug)}#catalog`}
        className="relative block overflow-hidden flex-shrink-0"
        style={{ aspectRatio: "4/3", background: CREAM2, borderRadius: "13px 13px 0 0" }}
        aria-label={`View ${product.name}`}
      >
        <Image
          src={product.primaryImage}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-600 group-hover:scale-[1.05]"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {/* Category chip */}
        <span
          className="absolute top-3 left-3 font-mono text-[9px] font-bold uppercase tracking-[0.16em] px-2.5 py-1"
          style={{
            background:   "rgba(26,18,8,0.68)",
            color:        ORANGE,
            borderRadius: "4px",
          }}
        >
          {product.category}
        </span>

        {/* Amazon badge */}
        {hasAmazon && (
          <a
            href={AMAZON_URLS[product.id]}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Buy on Amazon"
            className="absolute top-3 right-3 inline-flex items-center rounded-md"
            style={{ background: "#FF9900", padding: "5px 8px" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/amazon-logo.svg" alt="amazon" width={52} height={16} style={{ display: "block" }} />
          </a>
        )}
      </Link>

      {/* Info — always visible */}
      <div className="flex items-center justify-between px-4 py-3.5">
        <div className="min-w-0">
          <p
            className="font-sans font-bold text-[13px] leading-tight truncate"
            style={{ fontFamily: "'Outfit', sans-serif", color: INK, letterSpacing: "-0.01em" }}
          >
            {product.name}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] mt-0.5" style={{ color: MUTED }}>
            {product.length} · {product.material}
          </p>
        </div>

        <Link
          href={`/products?product=${encodeURIComponent(product.slug)}#catalog`}
          className="flex-shrink-0 ml-3 inline-flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200"
          style={{ border: "1px solid rgba(26,71,49,0.14)", color: MUTED }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "rgba(26,71,49,0.07)";
            el.style.borderColor = GREEN;
            el.style.color = GREEN;
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "transparent";
            el.style.borderColor = "rgba(26,71,49,0.14)";
            el.style.color = MUTED;
          }}
          aria-label={`View ${product.name} specs`}
        >
          <ArrowUpRight size={13} strokeWidth={2.5} />
        </Link>
      </div>
    </motion.div>
  );
}

export default function ProductEcosystem() {
  const [active, setActive] = useState<Category>("All");
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  const ids =
    active === "All"
      ? ALL_IDS
      : [...PRODUCTS_BY_CAT[active]].map(String);

  const displayed = ids.slice(0, 12);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: CREAM }}
      aria-label="Biopapro product range"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 pt-20 md:pt-28 pb-20 md:pb-28">

        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: E }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.28em]" style={{ color: ORANGE }}>04</span>
              <span className="w-5 h-px" style={{ background: "rgba(233,115,22,0.3)" }} />
              <span className="font-mono text-[11px] uppercase tracking-[0.28em]" style={{ color: INK }}>Product Range</span>
            </div>
            <h2
              style={{
                fontFamily:    "'Outfit', sans-serif",
                fontWeight:    900,
                fontSize:      "clamp(2.4rem, 5vw, 5rem)",
                lineHeight:    0.9,
                letterSpacing: "-0.03em",
                color:         INK,
              }}
            >
              THE
              <br />
              <span style={{ color: ORANGE }}>RANGE.</span>
            </h2>
          </motion.div>

          {/* Category filters */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6, ease: E }}
            className="flex flex-wrap gap-2"
          >
            {CATS.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] px-4 py-2 transition-all duration-200"
                style={{
                  background:   active === cat ? ORANGE : "transparent",
                  color:        active === cat ? "#FFFFFF" : INK,
                  border:       `1px solid ${active === cat ? ORANGE : "rgba(26,18,8,0.2)"}`,
                  borderRadius: "6px",
                }}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Grid — uniform 4-column */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {displayed.map((id, i) => (
            <ProductCard key={`${active}-${id}`} id={id} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6, ease: E }}
          className="flex justify-center mt-12"
        >
          <Link
            href="/products"
            className="group inline-flex items-center gap-3 px-8 py-4 font-mono text-[12px] font-bold uppercase tracking-[0.22em] transition-colors duration-200"
            style={{ background: GREEN, color: "#FFFFFF", borderRadius: "8px" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#123320")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = GREEN)}
          >
            View Full Catalog — 30+ SKUs
            <ArrowUpRight size={14} strokeWidth={2.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
