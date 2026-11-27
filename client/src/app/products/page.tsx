"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SearchX } from "lucide-react";
import toast from "react-hot-toast";
import Pagination from "@/components/Pagination";
import ProductCard from "@/components/ProductCard";
import StorefrontShell from "@/components/StorefrontShell";
import { useAppContext } from "@/context/AppContext";
import { api, getErrorMessage } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import type { PaginationMeta, Product } from "@/types";

const PAGE_LIMIT = 10;

export default function AllProductsPage() {
  const { searchQuery, setSearchQuery } = useAppContext();
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: PAGE_LIMIT,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  useEffect(() => {
    const fetchPaginatedProducts = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/api/product/list", {
          params: {
            page,
            limit: PAGE_LIMIT,
            inStock: "true",
            ...(searchQuery.trim() ? { search: searchQuery.trim() } : {}),
          },
        });
        if (data.success) {
          setProducts(data.products || []);
          if (data.pagination) {
            setPagination(data.pagination);
          }
        }
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    void fetchPaginatedProducts();
  }, [page, searchQuery]);

  return (
    <StorefrontShell>
      <div className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              All Products
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {pagination.total} fresh items available
            </p>
          </div>

          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <Link
              href="/products"
              onClick={() => setSearchQuery("")}
              className="shrink-0 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-white"
            >
              All
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.path}
                href={`/products/${cat.path.toLowerCase()}`}
                className="shrink-0 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-xs font-medium text-gray-600 transition hover:border-primary/40 hover:text-primary"
              >
                {cat.text}
              </Link>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {Array.from({ length: PAGE_LIMIT }, (_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-2xl border border-gray-200 bg-gray-100"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="mt-16 flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-200 py-16 text-center">
            <SearchX className="h-10 w-10 text-gray-400" />
            <p className="mt-3 text-base font-semibold text-gray-800">
              No matching products found
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Try clearing your search or browsing a category.
            </p>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="mt-4 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Clear search
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              total={pagination.total}
              limit={pagination.limit}
              onPageChange={(nextPage) => {
                setPage(nextPage);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </>
        )}
      </div>
    </StorefrontShell>
  );
}
