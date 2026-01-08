"use client";

import { useGetProductsQuery } from "@/app/lib/features/product/productApi";
import Image from "next/image";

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
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Product Catalog</h1>
      {isFetching && (
        <p className="text-xs text-blue-500 animate-pulse">Updating...</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products?.map((product) => (
          <div
            key={product.id}
            className="border p-4 rounded-lg shadow hover:shadow-lg transition bg-white"
          >
            <div className="relative w-full h-48 mb-4">
              <Image
                fill
                src={product.thumbnail}
                alt={product.title}
                className="object-cover rounded-md"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <h2 className="font-semibold text-lg">{product.title}</h2>
            <p className="text-gray-600 text-sm line-clamp-2">
              {product.description}
            </p>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-green-600 font-bold">${product.price}</span>
              <span className="text-xs text-gray-400">
                Rating: {product.rating}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
