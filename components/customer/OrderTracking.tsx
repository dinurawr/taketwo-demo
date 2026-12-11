"use client";

import { useState } from "react";
import { ChevronLeft, Phone, MessageCircle, Bike, Star } from "lucide-react";

// Live tracking for an order placed in the demo. One delivery for the whole bag.
// The route draws itself, the courier rides out to where they are now, then keeps
// edging closer. Map is drawn at the phone's full 390px width so the rider sits
// exactly on the route.

const W = 390;
const H = 400;
const ROUTE = "M50 330 L50 250 L150 250 L150 170 L340 170 L340 102"; // streets below are drawn 40px lower to match

export type PlacedOrder = { id: string; count: number; total: number; brands: number };

function CourierPicture() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
      <circle cx="26" cy="26" r="26" fill="#F1EEE4" />
      {/* jacket */}
      <path d="M8 52c1-11 8-17 18-17s17 6 18 17z" fill="#181916" />
      <path d="M21 36l5 6 5-6" fill="none" stroke="#A3BA66" strokeWidth="2.2" strokeLinejoin="round" />
      {/* face */}
      <circle cx="26" cy="24" r="9" fill="#B7825A" />
      {/* helmet */}
      <path d="M15.5 22.5a10.5 10.5 0 0121 0v1.5h-21z" fill="#181916" />
      <path d="M17 19.5h18" stroke="#A3BA66" strokeWidth="2" />
      <path d="M33.5 24h4" stroke="#181916" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export default function OrderTracking({ order, onBack }: { order: PlacedOrder; onBack: () => void }) {
  const [note, setNote] = useState("");
  const steps = ["Ordered", "Packed", "On the way", "Delivered"];

  return (
    <div className="flex flex-col bg-white" style={{ height: 716 }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-2 pb-3">
        <button onClick={onBack} aria-label="Back" className="cursor-pointer">
          <ChevronLeft size={20} strokeWidth={1.5} className="text-[#181916]" />
        </button>
        <h1 className="text-lg font-bold text-[#181916]">Track order</h1>
        <span className="ml-auto text-xs text-[#6A6D68]">{order.id}</span>
      </div>

      {/* Map */}
      <div className="relative bg-[#F1EEE4] overflow-hidden shrink-0" style={{ width: W, height: H }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="block">
          <g transform="translate(0 40)">
            {/* streets */}
            <g stroke="#fff" strokeWidth="12" fill="none">
              <path d="M0 -6H390M0 62H390M0 130H390M0 210H390M0 290H390M50 -40V360M150 -40V360M260 -40V360M340 -40V360M200 130V210M100 210V290M0 20L120 -20M260 250L390 210M0 340H390" />
            </g>
            {/* a park and some blocks */}
            <rect x="164" y="146" width="84" height="52" rx="4" fill="#D5E0B5" />
            <g fill="#E6E3D9">
              <rect x="62" y="74" width="76" height="44" rx="4" />
              <rect x="272" y="74" width="56" height="44" rx="4" />
              <rect x="272" y="222" width="56" height="56" rx="4" />
              <rect x="112" y="222" width="76" height="56" rx="4" />
              <rect x="62" y="6" width="76" height="44" rx="4" />
              <rect x="164" y="6" width="84" height="44" rx="4" />
              <rect x="164" y="302" width="84" height="28" rx="4" />
            </g>
          </g>
          {/* route */}
          <path d={ROUTE} fill="none" stroke="#181916" strokeOpacity=".14" strokeWidth="5" strokeLinejoin="round" />
          <path className="t2-route" d={ROUTE} pathLength={1} fill="none" stroke="#181916" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
          {/* warehouse */}
          <rect x="38" y="318" width="24" height="24" rx="4" fill="#181916" />
          <text x="68" y="346" fontSize="11" fontWeight="600" fill="#181916">Take2</text>
          {/* home */}
          <circle cx="340" cy="102" r="12" fill="#A3BA66" stroke="#181916" strokeWidth="2.5" />
          <circle cx="340" cy="102" r="4" fill="#181916" />
        </svg>
        <div className="absolute rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#181916] shadow-sm" style={{ left: 286, top: 64 }}>
          Home
        </div>
        {/* courier */}
        <span className="t2-rider" style={{ offsetPath: `path("${ROUTE}")` }}>
          <Bike size={17} strokeWidth={2} className="text-white" />
        </span>
      </div>

      {/* Status and courier */}
      <div className="flex-1 px-5 pt-4 pb-4 flex flex-col">
        <div className="flex items-baseline justify-between">
          <p className="text-base font-semibold text-[#181916]">On the way</p>
          <span className="text-xs font-semibold text-[#181916] bg-[#A3BA66] rounded-full px-2.5 py-1">Arriving in 25 min</span>
        </div>
        <p className="text-xs text-[#6A6D68] mt-1">
          {order.count} {order.count === 1 ? "piece" : "pieces"}
          {order.brands > 1 ? ` from ${order.brands} brands` : ""}, in one delivery
        </p>
        <div className="grid grid-cols-4 gap-1.5 mt-3">
          {steps.map((t, k) => (
            <div key={t} className="flex flex-col gap-1.5">
              <i className={`block h-1 rounded-full ${k < 2 ? "bg-[#181916]" : k === 2 ? "bg-[#A3BA66]" : "bg-[#E6E3D9]"}`} />
              <span className={`text-[10px] ${k <= 2 ? "text-[#181916] font-medium" : "text-[#777A75]"}`}>{t}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#E6E3D9] p-3">
          <CourierPicture />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#181916]">Nuwan Perera</p>
            <p className="text-[11px] text-[#6A6D68] flex items-center gap-1">
              Your Take2 courier · <Star size={10} className="fill-[#181916] text-[#181916]" /> 4.9
            </p>
            <p className="text-[11px] text-[#6A6D68]">Scooter · WP BGL-4821</p>
          </div>
          <button
            onClick={() => setNote("Demo: this would call your courier.")}
            aria-label="Call courier"
            className="w-10 h-10 rounded-full bg-[#F1EEE4] flex items-center justify-center cursor-pointer"
          >
            <Phone size={16} className="text-[#181916]" />
          </button>
          <button
            onClick={() => setNote("Demo: this would message your courier.")}
            aria-label="Message courier"
            className="w-10 h-10 rounded-full bg-[#181916] flex items-center justify-center cursor-pointer"
          >
            <MessageCircle size={16} className="text-white" />
          </button>
        </div>
        <p className="mt-2 h-4 text-[11px] text-[#6A6D68] text-center">{note}</p>
      </div>
    </div>
  );
}
