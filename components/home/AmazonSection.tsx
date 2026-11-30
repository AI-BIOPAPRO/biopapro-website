"use client";

import Image from "next/image";
import { ExternalLink, ArrowUpRight } from "lucide-react";

import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { PRODUCTS } from "@/lib/products-data";

const GREEN       = "#1A4731";
const CREAM       = "#F5F0E6";
const CREAM2      = "#EDE5D4";
const ORANGE      = "#E97316";
const INK         = "#1A1208";
const MUTED       = "#7A6B54";
const AMZN_ORANGE = "#FF9900";
const EASE        = [0.16, 1, 0.3, 1] as const;

const AMAZON_FEATURED = [
  { id: "fork-140",  url: "https://www.amazon.in/dp/B0HHHXTSTW", pack: "Pack of 100" },
  { id: "spoon-140", url: "https://www.amazon.in/dp/B0HHHRVZD2", pack: "Pack of 100" },
  { id: "spork-160", url: "https://www.amazon.in/dp/B0HHHLBJGR", pack: "Pack of 100" },
];

export default function AmazonSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  const featured = AMAZON_FEATURED.map(({ id, url, pack }) => ({
    product: PRODUCTS.find((p) => p.id === id),
    url,
    pack,
  })).filter((x) => x.product);

  return (
    <section
      ref={ref}
      className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-24"
    >
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: EASE }}
        className="flex items-center gap-2 mb-10"
      >
        <span
          className="font-mono text-[11px] uppercase tracking-[0.26em]"
          style={{ color: ORANGE }}
        >
          11
        </span>
        <span className="w-5 h-px" style={{ background: "rgba(233,115,22,0.4)" }} />
        <span
          className="font-mono text-[11px] uppercase tracking-[0.22em]"
          style={{ color: MUTED }}
        >
          How to Order
        </span>
      </motion.div>

      {/* Split panel */}
      <div
        className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-2xl"
        style={{ border: "1px solid rgba(26,71,49,0.15)" }}
      >
        {/* ── Left: B2B / Wholesale ── */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          className="relative flex flex-col p-10 md:p-14"
          style={{ background: GREEN }}
        >
          {/* decorative circle */}
          <div
            className="absolute -top-24 -left-24 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: "rgba(245,240,230,0.03)" }}
          />

          <div
            className="font-mono text-[10px] uppercase tracking-[0.3em] mb-6"
            style={{ color: "rgba(245,240,230,0.35)" }}
          >
            For Businesses
          </div>

          <h2
            className="mb-5"
            style={{
              fontFamily:    "'Outfit', sans-serif",
              fontWeight:    900,
              fontSize:      "clamp(2rem, 3.2vw, 2.8rem)",
              letterSpacing: "-0.03em",
              color:         CREAM,
              lineHeight:    0.95,
            }}
          >
            BULK &<br />
            <span style={{ color: ORANGE }}>CUSTOM ORDERS</span>
          </h2>

          <p
            className="text-[14px] leading-relaxed mb-8 max-w-xs"
            style={{ color: "rgba(245,240,230,0.6)", fontFamily: "'Outfit', sans-serif" }}
          >
            For hotels, airlines, caterers, cloud kitchens, and exporters. Direct from factory with custom packaging and full export documentation.
          </p>

          <ul className="flex flex-col gap-2.5 mb-10">
            {[
              "MOQ from 10,000 pcs",
              "Custom branding & packaging",
              "Export-ready documentation",
              "Direct factory pricing",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: ORANGE }}
                />
                <span
                  className="font-mono text-[11px] uppercase tracking-[0.14em]"
                  style={{ color: "rgba(245,240,230,0.5)" }}
                >
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-auto">
            <Link
              href="/contact#inquiry-form"
              className="group inline-flex items-center gap-2 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white rounded-lg transition-colors duration-200"
              style={{ background: ORANGE }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "#C4580A")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background = ORANGE)
              }
            >
              Request a Quote
              <ArrowUpRight
                size={12}
                strokeWidth={2.5}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
              />
            </Link>
          </div>
        </motion.div>

        {/* ── Right: Amazon / Retail ── */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE, delay: 0.18 }}
          className="flex flex-col p-10 md:p-14"
          style={{
            background:  CREAM,
            borderLeft:  "1px solid rgba(26,71,49,0.1)",
            borderTop:   "1px solid rgba(26,71,49,0.1)",
          }}
        >
          <div
            className="font-mono text-[10px] uppercase tracking-[0.3em] mb-5"
            style={{ color: MUTED }}
          >
            Retail Packs
          </div>

          {/* Amazon logo */}
          <div className="mb-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/amazon-logo.svg" alt="amazon" width={126} height={38} style={{ display: "block" }} />
          </div>

          <h2
            className="mb-5"
            style={{
              fontFamily:    "'Outfit', sans-serif",
              fontWeight:    900,
              fontSize:      "clamp(1.5rem, 2.4vw, 2.2rem)",
              letterSpacing: "-0.03em",
              color:         INK,
              lineHeight:    1,
            }}
          >
            SHOP NOW ON{" "}
            <span style={{ color: AMZN_ORANGE }}>AMAZON INDIA</span>
          </h2>

          <p
            className="text-[14px] leading-relaxed mb-8 max-w-xs"
            style={{ color: MUTED, fontFamily: "'Outfit', sans-serif" }}
          >
            Retail packs of 50–100 pcs available now. Perfect for home use, small restaurants, and event catering.
          </p>

          {/* Product mini-cards */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {featured.map(({ product, url, pack }) =>
              product ? (
                <a
                  key={product.id}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                  style={{
                    background:   CREAM2,
                    borderRadius: "10px",
                    border:       "1px solid rgba(26,71,49,0.1)",
                  }}
                >
                  <div
                    className="relative overflow-hidden"
                    style={{ height: "90px", background: "#E0D4C4" }}
                  >
                    <Image
                      src={product.primaryImage}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="150px"
                    />
                  </div>
                  <div className="p-2.5">
                    <div
                      className="font-mono text-[9px] uppercase tracking-[0.18em] mb-0.5"
                      style={{ color: MUTED }}
                    >
                      {product.length}
                    </div>
                    <div
                      className="font-mono text-[9px] font-bold uppercase tracking-[0.1em]"
                      style={{ color: INK }}
                    >
                      {pack}
                    </div>
                  </div>
                </a>
              ) : null
            )}
          </div>

          <div className="mt-auto flex flex-col gap-3">
            <a
              href="https://www.amazon.in/s?k=biopapro+wooden+cutlery"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-lg transition-all duration-200"
              style={{ background: AMZN_ORANGE, color: "#000" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "#E68900")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background = AMZN_ORANGE)
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/amazon-logo.svg" alt="amazon" width={200} height={60} style={{ display: "block", width: "200px", height: "60px", flexShrink: 0 }} />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] flex-shrink-0">
                Shop Now
              </span>
              <ExternalLink
                size={12}
                strokeWidth={2.5}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
              />
            </a>

            <a
              href="https://biopapro.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg transition-all duration-200"
              style={{ border: `1.5px solid ${GREEN}`, color: GREEN, background: "transparent" }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = GREEN;
                el.style.color = CREAM;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = "transparent";
                el.style.color = GREEN;
              }}
            >
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
                Shop on Website
              </span>
              <ExternalLink
                size={12}
                strokeWidth={2.5}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
