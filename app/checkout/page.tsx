"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, ShieldCheck, Truck, Package } from "lucide-react";
import { useCart } from "@/lib/cart-context";

declare global {
  interface Window {
    Razorpay: new (opts: RazorpayOptions) => { open(): void };
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; email: string; contact: string };
  theme: { color: string };
  handler: (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => void;
}

const GREEN  = "#1A4731";
const CREAM  = "#F5F0E6";
const CREAM2 = "#EDE5D4";
const INK    = "#1A1208";
const MUTED  = "#7A6B54";
const ORANGE = "#E97316";

// Field must live OUTSIDE CheckoutPage — defining it inside causes React to
// remount the input on every render, immediately dropping keyboard focus.
function Field({
  label, name, type = "text", placeholder, value, error, onChange,
}: {
  label: string; name: string; type?: string; placeholder?: string;
  value: string; error?: string; onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block font-mono text-[10px] uppercase tracking-[0.2em] mb-1.5" style={{ color: MUTED }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl text-[14px] outline-none transition-all duration-200"
        style={{
          background:  CREAM2,
          border:      `1.5px solid ${error ? "#B5533C" : "rgba(26,71,49,0.15)"}`,
          color:       INK,
          fontFamily:  "'Outfit', sans-serif",
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = GREEN)}
        onBlur={(e)  => (e.currentTarget.style.borderColor = error ? "#B5533C" : "rgba(26,71,49,0.15)")}
      />
      {error && <p className="font-mono text-[10px] mt-1" style={{ color: "#B5533C" }}>{error}</p>}
    </div>
  );
}

export default function CheckoutPage() {
  const router                  = useRouter();
  const { items, total, clearCart } = useCart();
  const [loading, setLoading]   = useState(false);
  const [form, setForm]         = useState({ name: "", email: "", phone: "", address: "", pincode: "", city: "" });
  const [errors, setErrors]     = useState<Partial<typeof form>>();

  useEffect(() => {
    const script = document.createElement("script");
    script.src   = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  if (items.length === 0) {
    return (
      <main className="min-h-screen flex items-center justify-center" style={{ background: CREAM }}>
        <div className="text-center">
          <p className="font-mono text-[14px] uppercase tracking-[0.2em] mb-4" style={{ color: MUTED }}>
            Your cart is empty
          </p>
          <button
            onClick={() => router.push("/products")}
            className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] px-6 py-3 rounded-lg"
            style={{ background: GREEN, color: CREAM }}
          >
            Shop Products
          </button>
        </div>
      </main>
    );
  }

  function validate() {
    const e: Partial<Record<keyof typeof form, string>> = {};
    if (!form.name.trim())    e.name    = "Required";
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone)) e.phone = "Enter valid 10-digit mobile";
    if (!form.address.trim()) e.address = "Required";
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode))  e.pincode = "Enter valid 6-digit pincode";
    if (!form.city.trim())    e.city    = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handlePay() {
    if (!validate()) return;
    setLoading(true);
    try {
      const res   = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total, receipt: `order_${Date.now()}` }),
      });
      const data  = await res.json();
      if (!res.ok) throw new Error(data.error);

      const options: RazorpayOptions = {
        key:         process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount:      data.amount,
        currency:    data.currency,
        name:        "Biopapro",
        description: "Wooden Cutlery Order",
        order_id:    data.orderId,
        prefill:     { name: form.name, email: form.email, contact: form.phone },
        theme:       { color: GREEN },
        handler: async (response) => {
          const verify = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          const vData = await verify.json();
          if (vData.success) {
            clearCart();
            router.push(`/order-confirmed?paymentId=${vData.paymentId}`);
          } else {
            alert("Payment verification failed. Please contact support.");
          }
        },
      };

      new window.Razorpay(options).open();
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const field = (name: keyof typeof form) => ({
    value:    form[name],
    error:    errors?.[name],
    onChange: (v: string) => setForm((p) => ({ ...p, [name]: v })),
  });

  return (
    <main className="min-h-screen" style={{ background: CREAM }}>
      <div className="max-w-[1100px] mx-auto px-5 md:px-10 py-10 md:py-16">

        {/* Back */}
        <button
          onClick={() => router.push("/products")}
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] mb-10 transition-opacity hover:opacity-70"
          style={{ color: MUTED }}
        >
          <ArrowLeft size={13} strokeWidth={2.5} />
          Back to Products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 items-start">

          {/* ── Left: Form ── */}
          <div>
            <h1
              className="mb-8"
              style={{
                fontFamily:    "'Outfit', sans-serif",
                fontWeight:    900,
                fontSize:      "clamp(1.8rem, 3.5vw, 2.8rem)",
                letterSpacing: "-0.03em",
                color:         INK,
                lineHeight:    0.95,
              }}
            >
              DELIVERY<br />
              <span style={{ color: ORANGE }}>DETAILS</span>
            </h1>

            <div className="flex flex-col gap-5">
              <Field label="Full Name *"        name="name"    placeholder="Rahul Sharma"              {...field("name")} />
              <Field label="Mobile Number *"    name="phone"   type="tel" placeholder="9876543210"     {...field("phone")} />
              <Field label="Email (optional)"   name="email"   type="email" placeholder="you@example.com" {...field("email")} />
              <Field label="Delivery Address *" name="address" placeholder="Flat / Building / Street"  {...field("address")} />
              <div className="grid grid-cols-2 gap-4">
                <Field label="Pincode *" name="pincode" placeholder="400001" {...field("pincode")} />
                <Field label="City *"    name="city"    placeholder="Mumbai"  {...field("city")} />
              </div>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mt-8">
              {[
                { icon: ShieldCheck, text: "Secure Payment" },
                { icon: Truck,       text: "Pan India Delivery" },
                { icon: Package,     text: "Eco Packaging" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <Icon size={14} style={{ color: GREEN }} strokeWidth={1.8} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: MUTED }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Order Summary ── */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(26,71,49,0.14)" }}
          >
            {/* Header */}
            <div className="px-6 py-5" style={{ background: GREEN }}>
              <p className="font-mono text-[11px] uppercase tracking-[0.26em]" style={{ color: "rgba(245,240,230,0.5)" }}>
                Order Summary
              </p>
            </div>

            {/* Items */}
            <div className="px-6 py-5 flex flex-col gap-4" style={{ background: CREAM2 }}>
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-3">
                  <div
                    className="relative flex-shrink-0 rounded-lg overflow-hidden"
                    style={{ width: 52, height: 52, background: CREAM }}
                  >
                    <Image src={product.primaryImage} alt={product.name} fill className="object-cover" sizes="52px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[12px] leading-tight truncate" style={{ fontFamily: "'Outfit', sans-serif", color: INK }}>
                      {product.name}
                    </p>
                    <p className="font-mono text-[10px] mt-0.5" style={{ color: MUTED }}>
                      Qty {quantity} × ₹{product.retailPrice}
                    </p>
                  </div>
                  <span className="font-mono text-[12px] font-bold flex-shrink-0" style={{ color: GREEN }}>
                    ₹{((product.retailPrice ?? 0) * quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            {/* Total + Pay */}
            <div className="px-6 py-5" style={{ background: CREAM, borderTop: "1px solid rgba(26,71,49,0.1)" }}>
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: MUTED }}>Total</span>
                <span
                  className="font-black text-[22px]"
                  style={{ fontFamily: "'Outfit', sans-serif", color: INK, letterSpacing: "-0.025em" }}
                >
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>

              <button
                onClick={handlePay}
                disabled={loading}
                className="w-full py-4 rounded-xl font-mono text-[12px] font-bold uppercase tracking-[0.2em] transition-all duration-200 disabled:opacity-60"
                style={{ background: GREEN, color: CREAM }}
                onMouseEnter={(e) => { if (!loading) (e.currentTarget as HTMLElement).style.background = "#123320"; }}
                onMouseLeave={(e) => { if (!loading) (e.currentTarget as HTMLElement).style.background = GREEN; }}
              >
                {loading ? "Processing…" : "Pay Now · UPI / Card"}
              </button>

              <p className="text-center font-mono text-[9px] uppercase tracking-[0.14em] mt-3" style={{ color: MUTED }}>
                Powered by Razorpay · 100% Secure
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
