"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import ProductCard from "@/components/ProductCard";

export default function BestSellersSection() {
  const { products, isLoadingProducts } = useAppContext();
  const bestSellers = products.filter((p) => p.inStock).slice(0, 5);

  return (
    <section className="mt-16">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Best Sellers
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Customer favorites restocked fresh daily
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          See all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {isLoadingProducts ? (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 5 }, (_, i) => (
            <div
              key={i}
              className="h-72 animate-pulse rounded-2xl border border-gray-200 bg-gray-100"
            />
          ))}
        </div>
      ) : bestSellers.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-gray-200 py-12 text-center text-sm text-gray-500">
          No products available right now.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {bestSellers.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
