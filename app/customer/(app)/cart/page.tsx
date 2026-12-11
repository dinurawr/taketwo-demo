"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Minus, Plus, Trash2, Check } from "lucide-react";
import { getBrand } from "@/data/brands";
import OrderTracking, { type PlacedOrder } from "@/components/customer/OrderTracking";

// One checkout for the whole bag, whichever brands the pieces come from.
// Take2 delivers everything together, so there is one delivery fee and one order.
const DELIVERY = 350;

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCart();
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);
  const [tracking, setTracking] = useState(false);

  const grouped: Record<string, typeof items> = {};
  for (const item of items) {
    if (!grouped[item.brand]) grouped[item.brand] = [];
    grouped[item.brand].push(item);
  }
  const brandCount = Object.keys(grouped).length;
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const total = totalPrice + DELIVERY;

  function checkout() {
    setPlaced({ id: `T2-${Math.floor(1000 + Math.random() * 9000)}`, count, total, brands: brandCount });
    clearCart();
  }

  // Live tracking for the order just placed
  if (placed && tracking) return <OrderTracking order={placed} onBack={() => setTracking(false)} />;

  // Order placed
  if (placed) {
    return (
      <div className="flex flex-col items-center justify-center px-6 text-center bg-white" style={{ height: 716 }}>
        <div className="w-14 h-14 rounded-full bg-[#A3BA66] flex items-center justify-center mb-5">
          <Check size={26} strokeWidth={2.5} className="text-[#181916]" />
        </div>
        <h2 className="text-xl font-bold text-[#181916] mb-2">Order placed</h2>
        <p className="text-sm text-[#6A6D68] mb-1">
          Order {placed.id} · {placed.count} {placed.count === 1 ? "piece" : "pieces"}
          {placed.brands > 1 ? ` from ${placed.brands} brands` : ""}
        </p>
        <p className="text-sm text-[#6A6D68] mb-6">Paid LKR {placed.total.toLocaleString()}. Take2 delivers it all together.</p>
        <button
          onClick={() => setTracking(true)}
          className="w-full max-w-[260px] py-3 bg-[#181916] text-white text-sm font-semibold rounded-full mb-3 cursor-pointer"
        >
          Track your order
        </button>
        <Link href="/customer/shop" className="text-sm font-medium text-[#181916] underline decoration-[#A3BA66] decoration-2 underline-offset-4">
          Keep shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      /* 844px phone − 64px status bar − 64px bottom nav = 716px visible area */
      <div className="flex flex-col items-center justify-center px-5 text-center bg-white" style={{ height: 716 }}>
        <h2 className="text-lg font-bold text-[#181916] mb-2">Your bag is empty.</h2>
        <p className="text-sm text-[#6A6D68] mb-6">Add some pieces you love.</p>
        <Link href="/customer/shop" className="px-8 py-3 bg-[#181916] text-white text-sm font-semibold rounded-full">
          Shop now
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-white pb-6">
      <div className="flex items-center gap-3 px-5 pt-2 pb-4">
        <Link href="/customer">
          <ChevronLeft size={20} strokeWidth={1.5} className="text-[#181916]" />
        </Link>
        <h1 className="text-lg font-bold text-[#181916]">My Bag</h1>
        <span className="ml-auto text-sm text-[#6A6D68]">{count} items</span>
      </div>

      {/* Pieces, grouped by brand so you can see who makes what */}
      <div className="px-5 space-y-4">
        {Object.entries(grouped).map(([brandId, brandItems]) => {
          const brand = getBrand(brandId);
          const pieces = brandItems.reduce((s, i) => s + i.quantity, 0);
          return (
            <div key={brandId} className="bg-white rounded-2xl overflow-hidden border border-[#E6E3D9]">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#F1EEE4]">
                <span className="text-sm font-semibold text-[#181916]">{brand?.name ?? brandId}</span>
                <span className="text-xs text-[#6A6D68]">
                  {pieces} {pieces === 1 ? "piece" : "pieces"}
                </span>
              </div>
              {brandItems.map((item) => (
                <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-3 p-3 border-b border-[#F1EEE4] last:border-0">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F1EEE4] shrink-0">
                    <Image src={item.image} alt={item.name} width={64} height={64} className="object-cover w-full h-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-[#181916] leading-tight line-clamp-1">{item.name}</p>
                    <p className="text-[10px] text-[#6A6D68] mt-0.5">{item.size} · {item.color}</p>
                    <p className="text-sm font-semibold text-[#181916] mt-1">LKR {item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex flex-col items-end justify-between shrink-0">
                    <button
                      onClick={() => removeItem(item.productId, item.size, item.color)}
                      className="w-10 h-10 flex items-center justify-center cursor-pointer"
                      aria-label="Remove item"
                      style={{ touchAction: "manipulation" }}
                    >
                      <Trash2 size={14} className="text-[#777A75]" />
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                        className="w-10 h-10 rounded-full bg-[#F1EEE4] flex items-center justify-center cursor-pointer"
                        style={{ touchAction: "manipulation" }}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} className="text-[#181916]" />
                      </button>
                      <span className="text-xs font-semibold w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                        className="w-10 h-10 rounded-full bg-[#F1EEE4] flex items-center justify-center cursor-pointer"
                        style={{ touchAction: "manipulation" }}
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} className="text-[#181916]" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* One order summary and one checkout */}
      <div className="mx-5 mt-4 bg-[#F1EEE4] rounded-2xl p-4">
        <h3 className="text-sm font-semibold text-[#181916] mb-3">Order summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-[#6A6D68]">
            <span>Subtotal</span>
            <span>LKR {totalPrice.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-[#6A6D68]">
            <span>Delivery</span>
            <span>LKR {DELIVERY.toLocaleString()}</span>
          </div>
          <div className="h-px bg-[#E6E3D9] my-2" />
          <div className="flex justify-between font-semibold text-[#181916] text-base">
            <span>Total</span>
            <span>LKR {total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="px-5 mt-4">
        <button
          onClick={checkout}
          className="w-full py-3.5 rounded-full bg-[#181916] text-white text-sm font-semibold cursor-pointer active:scale-[0.99] transition-transform"
          style={{ touchAction: "manipulation" }}
        >
          Checkout · LKR {total.toLocaleString()}
        </button>
        <p className="mt-3 text-[11px] text-[#6A6D68] text-center">
          {brandCount > 1 ? `One checkout for all ${brandCount} brands. ` : "One checkout. "}Take2 delivers everything together.
        </p>
      </div>
    </div>
  );
}
