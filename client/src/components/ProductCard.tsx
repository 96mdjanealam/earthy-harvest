"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingCart, Star } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { getOptimizedImageUrl } from "@/lib/image";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  const { currency, addToCart, minusFromCart, cartItems } = useAppContext();
  const quantity = cartItems[product._id] || 0;
  const productHref = `/products/${product.category.toLowerCase()}/${product._id}`;

  const discountPct =
    product.price > product.offerPrice
      ? Math.round(((product.price - product.offerPrice) / product.price) * 100)
      : 0;

  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-gray-200/90 bg-white p-2.5 sm:p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md">
      <Link href={productHref} className="block">
        <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-gray-50/80 p-2.5 sm:p-3">
          {discountPct > 0 && (
            <span className="absolute left-2 top-2 z-10 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary sm:left-2.5 sm:top-2.5 sm:text-[11px]">
              -{discountPct}%
            </span>
          )}
          {product.image[0] && (
            <Image
              src={getOptimizedImageUrl(product.image[0], 500)}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 220px"
              className="object-contain p-2.5 sm:p-3 transition-transform duration-300 group-hover:scale-105"
            />
          )}
        </div>

        <div className="mt-2.5 sm:mt-3">
          <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400 sm:text-xs">
            {product.category}
          </p>
          <h3 className="mt-0.5 truncate text-sm font-semibold text-gray-800 group-hover:text-primary sm:text-base">
            {product.name}
          </h3>
          <div className="mt-1 flex items-center gap-0.5 sm:gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
                  i < 4
                    ? "fill-primary text-primary"
                    : "fill-gray-200 text-gray-200"
                }`}
              />
            ))}
            <span className="ml-1 text-[11px] text-gray-400 sm:text-xs">(4.0)</span>
          </div>
        </div>
      </Link>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-baseline gap-1.5">
          <span className="text-base font-bold text-gray-900 sm:text-lg">
            {currency}
            {product.offerPrice}
          </span>
          {product.price > product.offerPrice && (
            <span className="text-[11px] text-gray-400 line-through sm:text-xs">
              {currency}
              {product.price}
            </span>
          )}
        </div>

        {quantity === 0 ? (
          <button
            type="button"
            onClick={() => addToCart(product._id)}
            className="inline-flex h-8 items-center gap-1 rounded-xl border border-primary/30 bg-primary/10 px-2.5 text-[11px] font-semibold text-primary transition hover:bg-primary hover:text-white sm:h-9 sm:gap-1.5 sm:px-3 sm:text-xs cursor-pointer"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add
          </button>
        ) : (
          <div className="inline-flex h-8 items-center gap-1 rounded-xl border border-primary/30 bg-primary/10 px-1 text-primary sm:h-9 sm:gap-1.5 sm:px-1.5">
            <button
              type="button"
              onClick={() => minusFromCart(product._id)}
              aria-label="Decrease quantity"
              className="flex h-6 w-6 items-center justify-center rounded-lg transition hover:bg-primary/20 cursor-pointer"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-5 text-center text-xs font-bold">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => addToCart(product._id)}
              aria-label="Increase quantity"
              className="flex h-6 w-6 items-center justify-center rounded-lg transition hover:bg-primary/20 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
