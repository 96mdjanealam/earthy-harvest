"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Check,
  ChevronRight,
  Minus,
  Plus,
  ShoppingCart,
  Star,
} from "lucide-react";
import StorefrontShell from "@/components/StorefrontShell";
import ProductCard from "@/components/ProductCard";
import { useAppContext } from "@/context/AppContext";
import { getOptimizedImageUrl } from "@/lib/image";

export default function ProductDetailsPage() {
  const params = useParams<{ category: string; id: string }>();
  const router = useRouter();
  const {
    products,
    currency,
    addToCart,
    minusFromCart,
    cartItems,
    setSearchQuery,
  } = useAppContext();

  const product = useMemo(
    () => products.find((item) => item._id === params?.id),
    [products, params?.id]
  );

  const [thumbnail, setThumbnail] = useState<string | null>(null);

  useEffect(() => {
    if (product?.image?.[0]) {
      setThumbnail(product.image[0]);
    }
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(
        (item) =>
          item.inStock &&
          item.category === product.category &&
          item._id !== product._id
      )
      .slice(0, 5);
  }, [products, product]);

  if (!product) {
    return (
      <StorefrontShell>
        <div className="my-24 text-center">
          <p className="text-lg font-medium text-gray-700">
            Loading product details...
          </p>
          <Link
            href="/products"
            className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
          >
            Back to products
          </Link>
        </div>
      </StorefrontShell>
    );
  }

  const quantity = cartItems[product._id] || 0;

  return (
    <StorefrontShell>
      <div className="mt-8">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/products" className="hover:text-primary">
            Products
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link
            href={`/products/${product.category.toLowerCase()}`}
            className="hover:text-primary"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-primary">{product.name}</span>
        </nav>

        {/* Product Overview */}
        <div className="mt-8 grid gap-10 md:grid-cols-2 lg:gap-14">
          {/* Gallery */}
          <div className="flex flex-col-reverse gap-4 sm:flex-row">
            <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1 sm:flex-col sm:overflow-visible sm:pb-0">
              {product.image.map((image, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => setThumbnail(image)}
                  className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border bg-gray-50 p-1.5 transition sm:h-20 sm:w-20 cursor-pointer ${
                    thumbnail === image
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Image
                    src={getOptimizedImageUrl(image, 200)}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    fill
                    sizes="80px"
                    className="object-contain p-1"
                  />
                </button>
              ))}
            </div>

            <div className="relative flex flex-1 items-center justify-center rounded-2xl border border-gray-200 bg-gray-50/70 p-6 min-h-80 sm:min-h-[420px]">
              {thumbnail && (
                <Image
                  src={getOptimizedImageUrl(thumbnail, 900)}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-6"
                />
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {product.category}
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
              {product.name}
            </h1>

            <div className="mt-2.5 flex items-center gap-1">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < 4
                      ? "fill-primary text-primary"
                      : "fill-gray-200 text-gray-200"
                  }`}
                />
              ))}
              <span className="ml-1.5 text-sm text-gray-500">(4.0 rating)</span>
            </div>

            <div className="mt-6 rounded-2xl border border-gray-200 bg-surface p-5">
              {product.price > product.offerPrice && (
                <p className="text-sm text-gray-400 line-through">
                  MRP: {currency}
                  {product.price}
                </p>
              )}
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-gray-900">
                  {currency}
                  {product.offerPrice}
                </span>
                <span className="text-xs text-gray-500">
                  (Inclusive of all taxes)
                </span>
              </div>
            </div>

            <div className="mt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-700">
                About this product
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-gray-600">
                {product.description.map((desc, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-harvest-green" />
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {quantity === 0 ? (
                <button
                  type="button"
                  onClick={() => addToCart(product._id)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-primary bg-primary/10 py-3.5 text-sm font-semibold text-primary transition hover:bg-primary/20 cursor-pointer"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </button>
              ) : (
                <div className="flex items-center justify-between rounded-xl border border-primary bg-primary/10 px-4 py-2 text-primary">
                  <button
                    type="button"
                    onClick={() => minusFromCart(product._id)}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-primary/20 cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="text-base font-bold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => addToCart(product._id)}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-primary/20 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  if (quantity === 0) addToCart(product._id);
                  router.push("/cart");
                }}
                className="rounded-xl bg-primary py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dull cursor-pointer"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <div className="flex items-end justify-between">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                Related Products
              </h2>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  router.push("/products");
                }}
                className="text-sm font-semibold text-primary hover:underline cursor-pointer"
              >
                See more
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {relatedProducts.map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </StorefrontShell>
  );
}
