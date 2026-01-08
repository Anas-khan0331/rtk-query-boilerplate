"use client";

import { useGetProductsQuery } from "@/app/lib/features/product/productApi";
import Image from "next/image";
import Link from "next/link";

export default function ApiDebugger() {
  const {
    data: products,
    error,
    isLoading,
    isFetching,
  } = useGetProductsQuery();

  if (isLoading) {
    return <div className="p-10 text-center text-xl">Loading Products...</div>;
  }
  if (error) {
    return (
      <div className="p-10 text-red-500">
        Error loading products: {error.status || "Unknown Error"}
      </div>
    );
  }

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-indigo-500 font-semibold">
            Catalog
          </p>
          <h1 className="text-3xl font-black text-slate-900">Fresh Picks</h1>
          <p className="text-sm text-slate-500 mt-1">
            Crisp cards with glass overlays. Hover to peek; click to open.
          </p>
        </div>
        {isFetching && (
          <div className="text-xs text-indigo-500 animate-pulse">
            Updating...
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products?.map((product, idx) => (
          <Link
            href={`/products/${product?.id}`}
            key={product.id}
            className="group relative bg-white/70 backdrop-blur border border-white/50 rounded-3xl shadow-[0_10px_40px_rgba(15,23,42,0.08)] hover:shadow-[0_18px_60px_rgba(79,70,229,0.12)] transition-all duration-400 overflow-hidden"
            style={{ transform: `translateY(${(idx % 2) * 4}px)` }} // slight stagger
          >
            <div className="relative w-full h-56 overflow-hidden">
              <Image
                fill
                src={product.thumbnail}
                alt={product.title}
                className="object-cover transition-transform duration-600 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 via-slate-900/15 to-transparent" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/50 via-slate-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/90 backdrop-blur text-slate-800 shadow-sm">
                #{product.id}
              </div>
              <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800 shadow-sm">
                ⭐ {product.rating}
              </div>
            </div>

            <div className="p-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-tight bg-indigo-50 text-indigo-600 rounded-md">
                  {product.category || "Featured"}
                </span>
                {product.stock < 10 && (
                  <span className="text-[10px] font-semibold text-orange-600">
                    Low stock
                  </span>
                )}
              </div>

              <h2 className="text-lg font-bold text-slate-900 line-clamp-1">
                {product.title}
              </h2>
              <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                {product.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-black text-slate-900">
                    ${product.price}
                  </span>
                  <span className="text-[11px] text-slate-400 line-through">
                    ${(product.price * 1.2).toFixed(0)}
                  </span>
                </div>
                <span className="text-xs font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
                  View →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
