"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import Pagination from "@/components/Pagination";
import { useAppContext } from "@/context/AppContext";
import { api, getErrorMessage } from "@/lib/api";
import { getOptimizedImageUrl } from "@/lib/image";
import type { PaginationMeta, Product } from "@/types";

const PAGE_LIMIT = 8;

export default function SellerProductListPage() {
  const { currency, fetchProducts } = useAppContext();
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: PAGE_LIMIT,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);

  const loadProducts = useCallback(async (targetPage: number) => {
    try {
      setLoading(true);
      const { data } = await api.get("/api/product/list", {
        params: { page: targetPage, limit: PAGE_LIMIT },
      });
      if (data.success) {
        setProducts(data.products || []);
        if (data.pagination) {
          setPagination(data.pagination);
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProducts(page);
  }, [page, loadProducts]);

  const toggleStock = async (id: string, inStock: boolean) => {
    try {
      const { data } = await api.post("/api/product/stock", { id, inStock });
      if (data.success) {
        toast.success(data.message);
        await Promise.all([loadProducts(page), fetchProducts()]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="max-w-5xl">
      <h1 className="text-xl font-bold text-gray-900">All Products</h1>
      <p className="mt-1 text-sm text-gray-500">
        Manage product inventory and stock availability
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-600">
              <tr>
                <th className="px-5 py-3.5">Product</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="hidden px-5 py-3.5 sm:table-cell">
                  Selling Price
                </th>
                <th className="px-5 py-3.5">In Stock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-600">
              {loading ? (
                Array.from({ length: 5 }, (_, i) => (
                  <tr key={i}>
                    <td colSpan={4} className="px-5 py-4">
                      <div className="h-8 animate-pulse rounded-lg bg-gray-100" />
                    </td>
                  </tr>
                ))
              ) : products.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-10 text-center text-sm text-gray-500"
                  >
                    No products found.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50/70">
                    <td className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
                      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 p-1.5">
                        {product.image[0] && (
                          <Image
                            src={getOptimizedImageUrl(product.image[0], 120)}
                            alt={product.name}
                            fill
                            sizes="48px"
                            className="object-contain p-1"
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-gray-900">
                          {product.name}
                        </p>
                        <p className="text-xs font-medium text-primary sm:hidden">
                          {currency}
                          {product.offerPrice}
                        </p>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">{product.category}</td>
                    <td className="hidden px-5 py-3.5 font-medium text-gray-900 sm:table-cell">
                      {currency}
                      {product.offerPrice}
                    </td>
                    <td className="px-5 py-3.5">
                      <label className="relative inline-flex cursor-pointer items-center">
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          checked={product.inStock}
                          onChange={() =>
                            toggleStock(product._id, !product.inStock)
                          }
                        />
                        <div className="h-6 w-11 rounded-full bg-gray-200 transition peer-checked:bg-primary" />
                        <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
                      </label>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        total={pagination.total}
        limit={pagination.limit}
        onPageChange={(nextPage) => setPage(nextPage)}
      />
    </div>
  );
}
