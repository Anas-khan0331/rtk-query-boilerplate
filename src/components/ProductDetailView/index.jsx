"use client";
import { useGetProductByIdQuery } from "@/app/lib/features/product/productApi";
import Image from "next/image";
import Link from "next/link";

const ProductDetailView = ({ productId }) => {
  const {
    data: product,
    error,
    isLoading,
  } = useGetProductByIdQuery(productId, {
    skip: !productId,
  });
  if (!productId)
    return (
      <div className="p-20 text-center text-red-500 font-bold">
        Product ID missing.
      </div>
    );

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin" />
          <p className="text-slate-400 text-sm animate-pulse">
            Fetching product...
          </p>
        </div>
      </div>
    );
  }

  if (error)
    return (
      <div className="p-20 text-center text-red-500">
        Failed to load product details.
      </div>
    );

  return (
    <div>
      <div className="w-full min-h-screen bg-slate-50/50 py-8 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            <Link href="/" className="hover:text-indigo-600 transition-colors">
              Store
            </Link>
            <span>/</span>
            <span className="text-slate-900">{product.category}</span>
          </nav>

          <div className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200/50 flex flex-col lg:flex-row">
            <div className="w-full lg:w-[55%] relative group bg-slate-100">
              <div className="relative aspect-4/5 lg:aspect-auto lg:h-[700px] w-full overflow-hidden">
                <Image
                  fill
                  src={product.thumbnail}
                  alt={product.title}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1280px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-[10px] font-black text-slate-900 shadow-sm border border-slate-100">
                  {product.tags[0]}
                </span>
              </div>

              <div className="absolute bottom-6 right-6">
                <div className="bg-black/80 backdrop-blur text-white px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2">
                  <span>Rating {product.rating}</span>
                  <span className="text-amber-400">★</span>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-[45%] p-8 lg:p-14 flex flex-col">
              <div className="grow space-y-8">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded">
                      New Collection
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase ${
                        product.stock < 10 ? "text-red-500" : "text-slate-400"
                      }`}
                    >
                      {product.stock < 10
                        ? `Only ${product.stock} Left`
                        : "In Stock"}
                    </span>
                  </div>
                  <h1 className="text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
                    {product.title}
                  </h1>
                </div>
                <div className="flex items-end gap-4">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-400 line-through">
                      ${(product.price * 1.2).toFixed(2)}
                    </span>
                    <span className="text-4xl font-black text-slate-900">
                      ${product.price}
                    </span>
                  </div>
                  <span className="mb-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                    Save 20%
                  </span>
                </div>
                <div className="space-y-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    Description
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                    {product.description}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-6 pt-2">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">
                      Category
                    </p>
                    <p className="text-sm font-bold text-slate-800">
                      {product.category}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">
                      SKU
                    </p>
                    <p className="text-sm font-bold text-slate-800">
                      {product?.sku || "N/A"}
                    </p>
                  </div>
                </div>
                <div className="space-y-3 pt-6">
                  <button className="w-full bg-slate-900 hover:bg-indigo-600 text-white py-4 rounded-2xl font-bold transition-all duration-300 shadow-xl shadow-slate-200 active:scale-95 flex items-center justify-center gap-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                      />
                    </svg>
                    Add to Shopping Bag
                  </button>
                  <button className="w-full border-2 border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-800 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                    Wishlist
                  </button>
                </div>
                <div className="pt-6 flex justify-between border-t border-slate-100">
                  <div className="text-center space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase">
                      Express Shipping
                    </p>
                  </div>
                  <div className="text-center space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase">
                      Secure Payment
                    </p>
                  </div>
                  <div className="text-center space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase">
                      Easy Returns
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailView;
