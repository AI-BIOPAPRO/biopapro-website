"use client";

import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { type BioProduct } from "@/lib/products-data";

const GREEN  = "#1A4731";
const ORANGE = "#E97316";

export default function AddToCartButton({ product }: { product: BioProduct }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  if (!product.retailPrice) return null;

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <button
      onClick={handleAdd}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-all duration-200"
      style={{
        background: added ? GREEN : ORANGE,
        color: "#fff",
        flexShrink: 0,
      }}
      aria-label={`Add ${product.name} to cart`}
    >
      {added ? (
        <>
          <Check size={11} strokeWidth={2.5} />
          Added
        </>
      ) : (
        <>
          <ShoppingCart size={11} strokeWidth={2.5} />
          Add
        </>
      )}
    </button>
  );
}
