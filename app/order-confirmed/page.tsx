"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";

const GREEN  = "#1A4731";
const CREAM  = "#F5F0E6";
const INK    = "#1A1208";
const MUTED  = "#7A6B54";
const ORANGE = "#E97316";

function ConfirmedContent() {
  const params    = useSearchParams();
  const paymentId = params.get("paymentId");

  return (
    <main
      className="min-h-screen flex items-center justify-center px-5"
      style={{ background: CREAM }}
    >
      <div className="text-center max-w-md">
        {/* Icon */}
        <div
          className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-8"
          style={{ background: "rgba(26,71,49,0.08)" }}
        >
          <CheckCircle2 size={40} style={{ color: GREEN }} strokeWidth={1.8} />
        </div>

        {/* Heading */}
        <h1
          className="mb-3"
          style={{
            fontFamily:    "'Outfit', sans-serif",
            fontWeight:    900,
            fontSize:      "clamp(2rem, 5vw, 3rem)",
            letterSpacing: "-0.03em",
            color:         INK,
            lineHeight:    0.95,
          }}
        >
          ORDER<br />
          <span style={{ color: ORANGE }}>CONFIRMED!</span>
        </h1>

        <p
          className="text-[15px] leading-relaxed mb-2"
          style={{ color: MUTED, fontFamily: "'Outfit', sans-serif" }}
        >
          Thank you for your order. We'll pack it with care and dispatch it within 2 business days.
        </p>

        {paymentId && (
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] mb-8" style={{ color: "rgba(122,107,84,0.5)" }}>
            Payment ID: {paymentId}
          </p>
        )}

        {/* Delivery note */}
        <div
          className="flex items-start gap-3 text-left p-4 rounded-xl mb-8"
          style={{ background: "rgba(26,71,49,0.06)", border: "1px solid rgba(26,71,49,0.1)" }}
        >
          <Package size={16} style={{ color: GREEN, flexShrink: 0, marginTop: 2 }} strokeWidth={1.8} />
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] leading-relaxed" style={{ color: GREEN }}>
            Packed in eco-friendly kraft paper boxes · Ships pan-India via Blue Dart / Delhivery
          </p>
        </div>

        {/* CTA */}
        <Link
          href="/products"
          className="group inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] px-7 py-3.5 rounded-xl transition-colors duration-200"
          style={{ background: GREEN, color: CREAM }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#123320")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = GREEN)}
        >
          Continue Shopping
          <ArrowRight size={13} strokeWidth={2.5} className="group-hover:translate-x-0.5 transition-transform duration-200" />
        </Link>
      </div>
    </main>
  );
}

export default function OrderConfirmedPage() {
  return (
    <Suspense fallback={<main className="min-h-screen" style={{ background: "#F5F0E6" }} />}>
      <ConfirmedContent />
    </Suspense>
  );
}
