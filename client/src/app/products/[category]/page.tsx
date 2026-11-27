"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, PackageOpen } from "lucide-react";
import StorefrontShell from "@/components/StorefrontShell";
import ProductCard from "@/components/ProductCard";
import { useAppContext } from "@/context/AppContext";
import { CATEGORIES } from "@/lib/constants";

export default function ProductCategoryPage() {
  const params = useParams<{ category: string }>();
  const categorySlug = (params?.category || "").toLowerCase();
  const { products, isLoadingProducts } = useAppContext();

  const categoryInfo = CATEGORIES.find(
    (c) => c.path.toLowerCase() === categorySlug
  );

  const categoryProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          product.inStock && product.category.toLowerCase() === categorySlug
      ),
    [products, categorySlug]
  );

  return (
    <StorefrontShell>
      <div className="mt-10">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          All Products
        </Link>

        <div className="mt-3">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {categoryInfo?.text || categorySlug}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {categoryProducts.length} items in this category
          </p>
        </div>

        {isLoadingProducts ? (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {Array.from({ length: 5 }, (_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-2xl border border-gray-200 bg-gray-100"
              />
            ))}
          </div>
        ) : categoryProducts.length === 0 ? (
          <div className="mt-16 flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-200 py-16 text-center">
            <PackageOpen className="h-10 w-10 text-gray-400" />
            <p className="mt-3 text-base font-semibold text-gray-800">
              No products found in this category
            </p>
            <Link
              href="/products"
              className="mt-4 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white"
            >
              Browse all products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {categoryProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </StorefrontShell>
  );
}
