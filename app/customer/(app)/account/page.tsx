import { mockUser, rewardsTiers } from "@/data/user";
import { orders } from "@/data/orders";
import Link from "next/link";
import { ChevronRight, Package, Heart, Star } from "lucide-react";

const CUSTOMER_ID = "u1";

export default function AccountPage() {
  const myOrders = orders.filter((o) => o.customerId === CUSTOMER_ID);
  const tier = rewardsTiers.find((t) => t.name === mockUser.rewardsTier)!;
  const nextTier = rewardsTiers[rewardsTiers.indexOf(tier) + 1];
  const progress = nextTier
    ? ((mockUser.rewardsPoints - tier.minPoints) / (nextTier.minPoints - tier.minPoints)) * 100
    : 100;

  return (
    <div className="flex flex-col bg-white pb-20">
      {/* Profile header */}
      <div className="px-5 pt-2 pb-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#778D3F] flex items-center justify-center text-white font-bold text-lg shrink-0">
            {mockUser.avatar}
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#181916]">{mockUser.name}</h1>
            <p className="text-sm text-[#6A6D68] font-light">{mockUser.email}</p>
          </div>
          <Link
            href="/customer/account/edit"
            className="ml-auto text-xs font-semibold text-[#778D3F] underline-offset-2 hover:underline"
          >
            Edit Profile
          </Link>
        </div>
      </div>

      {/* Rewards card — hard corners */}
      <div className="mx-5 mb-4 overflow-hidden bg-[#F0EBE3] p-4">
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-[10px] text-[#777A75] uppercase tracking-widest mb-0.5">Membership</p>
            <p className="text-2xl font-bold text-[#181916]">{tier.name}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-[#181916]">{mockUser.rewardsPoints}</p>
            <p className="text-xs text-[#777A75]">points</p>
          </div>
        </div>
        <div className="h-1.5 bg-[#181916]/10 overflow-hidden">
          <div
            className="h-full transition-all"
            style={{ width: `${Math.min(progress, 100)}%`, backgroundColor: "#A3BA66" }}
          />
        </div>
        {nextTier && (
          <p className="mt-1.5 text-[10px] text-[#777A75]">
            {nextTier.minPoints - mockUser.rewardsPoints} pts to {nextTier.name}
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tier.perks.map((perk) => (
            <span key={perk} className="text-[10px] bg-[#181916]/8 border border-[#181916]/10 px-2 py-0.5 text-[#6A6D68]">
              {perk}
            </span>
          ))}
        </div>
      </div>

      {/* Stats — hard corners */}
      <div className="mx-5 mb-4 grid grid-cols-3 gap-2">
        {[
          { label: "Orders", value: myOrders.length },
          { label: "Saved", value: mockUser.favoriteIds.length },
          { label: "Reviews", value: 2 },
        ].map(({ label, value }) => (
          <div key={label} className="bg-[#F1EEE4] p-3 text-center border border-[#F1EEE4]">
            <p className="text-xl font-bold text-[#181916]">{value}</p>
            <p className="text-xs text-[#6A6D68] font-light">{label}</p>
          </div>
        ))}
      </div>

      {/* Body measurements — hard corners */}
      <div className="mx-5 mb-4 bg-[#F1EEE4] p-4">
        <p className="text-sm font-bold text-[#181916] mb-3">My Measurements</p>
        <div className="flex gap-4">
          <div className="flex-1">
            <p className="text-xs text-[#6A6D68] font-light">Height</p>
            <p className="text-sm font-semibold text-[#181916] mt-0.5">{mockUser.height}</p>
          </div>
          <div className="flex-1">
            <p className="text-xs text-[#6A6D68] font-light">Weight (private)</p>
            <p className="text-sm font-semibold text-[#181916] mt-0.5">••• kg</p>
          </div>
        </div>
        <p className="text-[10px] text-[#778D3F] mt-2 font-medium">
          ✓ Used for personalised size recommendations
        </p>
      </div>

      {/* Quick links */}
      <div className="mx-5 bg-white overflow-hidden border border-[#F1EEE4]">
        {[
          { icon: Package, label: "My Orders", href: "/customer/orders" },
          { icon: Heart, label: "Saved Items", href: "/customer/favorites" },
          { icon: Star, label: "My Reviews", href: "#" },
        ].map(({ icon: Icon, label, href }) => (
          <Link
            key={label}
            href={href}
            className="flex items-center gap-3 px-4 py-3.5 border-b border-[#F1EEE4] last:border-0"
          >
            <Icon size={16} strokeWidth={1.5} className="text-[#778D3F]" />
            <span className="text-sm font-medium text-[#181916] flex-1">{label}</span>
            <ChevronRight size={16} strokeWidth={1.5} className="text-[#777A75]" />
          </Link>
        ))}
      </div>
    </div>
  );
}
