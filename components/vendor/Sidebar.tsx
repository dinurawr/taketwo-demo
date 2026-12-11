"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { BarChart2, Megaphone, ShoppingBag, Package, Users, MailWarning, ChevronLeft } from "lucide-react";
import { SELLER } from "@/data/seller-fixtures";

const NAV_ITEMS = [
  { href: "/vendor/analytics", icon: BarChart2,   label: "Analytics" },
  { href: "/vendor/marketing", icon: Megaphone,   label: "Marketing" },
  { href: "/vendor/orders",    icon: ShoppingBag, label: "Orders"    },
  { href: "/vendor/recovery",  icon: MailWarning, label: "Recovery"  },
  { href: "/vendor/products",  icon: Package,     label: "Products"  },
  { href: "/vendor/customers", icon: Users,       label: "Customers" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[220px] shrink-0 bg-white border-r border-[#E6E3D9] min-h-screen flex flex-col">
      {/* Logo */}
      <div className="pt-14 pb-5 w-full flex justify-center">
        <Image src="/take2-logo.png" alt="Take2" width={96} height={36} />
      </div>

      {/* Brand card */}
      <div className="px-4 pb-5">
        <div className="bg-gradient-to-br from-[#181916] via-[#181916] to-[#778d3f] rounded-xl px-3 py-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="11" y="15.5" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="Georgia, serif" fill="white" letterSpacing="0.5">SS</text>
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-white truncate leading-tight">
              {SELLER.name}
            </p>
            <p className="text-[10px] text-[#a3ba66] mt-0.5">
              {SELLER.followerCount.toLocaleString()} followers
            </p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-4 h-px bg-[#F1EEE4] mb-2" />

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 space-y-0.5">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                isActive
                  ? "bg-[#F1EEE4] text-[#181916]"
                  : "text-[#6A6D68] hover:text-[#181916] hover:bg-[#F1EEE4]"
              }`}
            >
              <Icon size={15} strokeWidth={isActive ? 2 : 1.5} className="shrink-0" />
              <span className="text-[13px] font-medium">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-[#F1EEE4]">
        <Link
          href="/"
          className="flex items-center gap-2 text-[#777A75] hover:text-[#181916] text-[12px] transition-colors px-3 py-2 rounded-lg hover:bg-[#F1EEE4]"
        >
          <ChevronLeft size={13} />
          <span>Back to storefront</span>
        </Link>
      </div>
    </aside>
  );
}
