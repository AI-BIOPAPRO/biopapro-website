"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart-context";

const GREEN  = "#1A4731";
const CREAM  = "#F5F0E6";
const CREAM2 = "#EDE5D4";
const INK    = "#1A1208";
const MUTED  = "#7A6B54";
const ORANGE = "#E97316";

export default function CartDrawer() {
  const { items, count, total, isOpen, closeCart, removeItem, updateQty } = useCart();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          style={{ background: "rgba(26,18,8,0.45)" }}
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className="fixed top-0 right-0 h-full z-50 flex flex-col"
        style={{
          width: "min(420px, 100vw)",
          background: CREAM,
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.32s cubic-bezier(0.16,1,0.3,1)",
          boxShadow: "-8px 0 40px rgba(26,18,8,0.12)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5 flex-shrink-0"
          style={{ borderBottom: "1px solid rgba(26,71,49,0.12)" }}
        >
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={18} style={{ color: GREEN }} strokeWidth={2} />
            <span
              className="font-mono text-[13px] font-bold uppercase tracking-[0.2em]"
              style={{ color: INK }}
            >
              Cart
            </span>
            {count > 0 && (
              <span
                className="inline-flex items-center justify-center w-5 h-5 rounded-full font-mono text-[10px] font-bold"
                style={{ background: ORANGE, color: "#fff" }}
              >
                {count}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="flex items-center justify-center w-8 h-8 rounded-lg transition-colors duration-150"
            style={{ border: "1px solid rgba(26,71,49,0.14)", color: MUTED }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = CREAM2)}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
            aria-label="Close cart"
          >
            <X size={14} strokeWidth={2.5} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBag size={40} style={{ color: "rgba(26,71,49,0.15)" }} strokeWidth={1.5} />
              <p className="font-mono text-[12px] uppercase tracking-[0.2em]" style={{ color: MUTED }}>
                Your cart is empty
              </p>
              <button
                onClick={closeCart}
                className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] px-5 py-2.5 rounded-lg transition-colors duration-150"
                style={{ background: GREEN, color: CREAM }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-4 pb-4"
                  style={{ borderBottom: "1px solid rgba(26,71,49,0.08)" }}
                >
                  {/* Image */}
                  <div
                    className="relative flex-shrink-0 overflow-hidden rounded-xl"
                    style={{ width: 80, height: 80, background: CREAM2 }}
                  >
                    <Image
                      src={product.primaryImage}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p
                      className="font-sans font-bold text-[13px] leading-tight mb-0.5 truncate"
                      style={{ fontFamily: "'Outfit', sans-serif", color: INK }}
                    >
                      {product.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] mb-2" style={{ color: MUTED }}>
                      Pack of {product.retailPackSize ?? product.pcsPerBag}
                    </p>

                    <div className="flex items-center justify-between">
                      {/* Qty controls */}
                      <div
                        className="inline-flex items-center rounded-lg overflow-hidden"
                        style={{ border: "1px solid rgba(26,71,49,0.18)" }}
                      >
                        <button
                          onClick={() => updateQty(product.id, quantity - 1)}
                          className="flex items-center justify-center w-7 h-7 transition-colors duration-150"
                          style={{ color: MUTED }}
                          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = CREAM2)}
                          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
                        >
                          <Minus size={11} strokeWidth={2.5} />
                        </button>
                        <span
                          className="font-mono text-[12px] font-bold w-7 text-center"
                          style={{ color: INK }}
                        >
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQty(product.id, quantity + 1)}
                          className="flex items-center justify-center w-7 h-7 transition-colors duration-150"
                          style={{ color: MUTED }}
                          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = CREAM2)}
                          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
                        >
                          <Plus size={11} strokeWidth={2.5} />
                        </button>
                      </div>

                      {/* Price */}
                      <span
                        className="font-mono text-[13px] font-bold"
                        style={{ color: GREEN }}
                      >
                        ₹{((product.retailPrice ?? 0) * quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(product.id)}
                    className="flex-shrink-0 self-start mt-0.5"
                    style={{ color: "rgba(26,18,8,0.25)" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#B5533C")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(26,18,8,0.25)")}
                    aria-label="Remove"
                  >
                    <X size={13} strokeWidth={2.5} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="flex-shrink-0 px-6 py-5"
            style={{ borderTop: "1px solid rgba(26,71,49,0.12)" }}
          >
            {/* Total row */}
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: MUTED }}>
                Total
              </span>
              <span
                className="font-sans font-black text-[20px]"
                style={{ fontFamily: "'Outfit', sans-serif", color: INK, letterSpacing: "-0.02em" }}
              >
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="group flex items-center justify-center gap-2.5 w-full py-4 rounded-xl font-mono text-[12px] font-bold uppercase tracking-[0.2em] transition-colors duration-200"
              style={{ background: GREEN, color: CREAM }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#123320")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = GREEN)}
            >
              Checkout
              <ArrowRight size={14} strokeWidth={2.5} className="group-hover:translate-x-0.5 transition-transform duration-200" />
            </Link>

            <p className="text-center font-mono text-[10px] uppercase tracking-[0.14em] mt-3" style={{ color: MUTED }}>
              Pay securely via UPI, Card, or Net Banking
            </p>
          </div>
        )}
      </div>
    </>
  );
}
