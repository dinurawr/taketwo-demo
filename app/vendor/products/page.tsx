import Image from "next/image";
import { SELLER, SELLER_PRODUCTS } from "@/data/seller-fixtures";
import { CheckCircle2 } from "lucide-react";
import { Rs } from "@/components/vendor/Rs";

// The vendor dashboard plays Serendib Style, whose catalogue lives with the other seller data
// (the customer shop has a different set of brands).
export default function VendorProductsPage() {
  const myProducts = SELLER_PRODUCTS;

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8 gap-3 md:gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="text-[#181916]">Take2 </span><span className="text-[#778D3F]">Catalog</span>
          </h1>
          <p className="text-xs tracking-wide text-[#777A75] mt-2">
            {SELLER.name} · {myProducts.length} products
          </p>
        </div>
        <div className="flex items-center gap-2 bg-[#EEF2E1] text-[#778D3F] px-3 py-1.5 rounded-lg text-xs font-medium shrink-0">
          <CheckCircle2 size={13} strokeWidth={2} />
          Shopify Connected
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block bg-white rounded-xl overflow-hidden border border-[#E6E3D9]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#F1EEE4] bg-[#F1EEE4]">
              {["Product", "Category", "Price", "Sizes", "Status"].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-[11px] font-medium text-[#777A75] uppercase tracking-widest">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {myProducts.map((product, i) => (
              <tr
                key={product.id}
                className={`hover:bg-[#F1EEE4] transition-colors ${i !== myProducts.length - 1 ? "border-b border-[#F1EEE4]" : ""}`}
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#F1EEE4] shrink-0">
                      <Image src={product.image} alt={product.name} width={40} height={40} className="object-cover w-full h-full" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#181916]">{product.name}</p>
                      <p className="text-[10px] text-[#777A75] mt-0.5">{product.stock} in stock</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-[11px] font-medium bg-[#F1EEE4] text-[#6A6D68] px-2 py-1 rounded-md">
                    {product.category}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <Rs value={product.price} className="font-mono-num text-xs font-semibold text-[#181916]" />
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex flex-wrap gap-1">
                    {product.sizes.map((s) => (
                      <span key={s} className="text-[10px] font-medium bg-[#F1EEE4] text-[#6A6D68] px-1.5 py-0.5 rounded">
                        {s}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className={`text-[11px] font-medium px-2 py-1 rounded-md ${
                    !product.isLowStock
                      ? "bg-[#EEF2E1] text-[#778D3F]"
                      : "bg-[#FEF2F2] text-[#DC2626]"
                  }`}>
                    {product.isLowStock ? "Low stock" : "In stock"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-5 py-3 bg-[#F1EEE4] border-t border-[#F1EEE4]">
          <p className="text-[11px] text-[#777A75]">
            Synced automatically via Shopify webhook · Last sync: just now
          </p>
        </div>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden bg-white rounded-xl border border-[#E6E3D9] overflow-hidden">
        {myProducts.map((product, i) => (
          <div
            key={product.id}
            className={`flex items-center gap-3 px-4 py-3.5 ${i !== myProducts.length - 1 ? "border-b border-[#F1EEE4]" : ""}`}
          >
            <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#F1EEE4] shrink-0">
              <Image src={product.image} alt={product.name} width={48} height={48} className="object-cover w-full h-full" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-medium text-[#181916] truncate">{product.name}</p>
                <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md shrink-0 ${
                  !product.isLowStock ? "bg-[#EEF2E1] text-[#778D3F]" : "bg-[#FEF2F2] text-[#DC2626]"
                }`}>
                  {product.isLowStock ? "Low" : "In stock"}
                </span>
              </div>
              <p className="text-[10px] text-[#777A75] mt-0.5">{product.stock} in stock · {product.category}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <p className="font-mono-num text-xs font-semibold text-[#181916]">₨ {product.price.toLocaleString()}</p>
                <div className="flex gap-1">
                  {product.sizes.map((s) => (
                    <span key={s} className="text-[9px] font-medium bg-[#F1EEE4] text-[#6A6D68] px-1 py-0.5 rounded">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className="px-4 py-3 bg-[#F1EEE4] border-t border-[#F1EEE4]">
          <p className="text-[11px] text-[#777A75]">Synced via Shopify · Last sync: just now</p>
        </div>
      </div>
    </div>
  );
}
