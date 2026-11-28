"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PackageCheck } from "lucide-react";
import toast from "react-hot-toast";
import Pagination from "@/components/Pagination";
import StorefrontShell from "@/components/StorefrontShell";
import { useAppContext } from "@/context/AppContext";
import { api, getErrorMessage } from "@/lib/api";
import { getOptimizedImageUrl } from "@/lib/image";
import type { Order, PaginationMeta } from "@/types";

const PAGE_LIMIT = 5;

export default function MyOrdersPage() {
  const { currency, user, isAuthLoading, setShowUserLogin } = useAppContext();
  const [orders, setOrders] = useState<Order[]>([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: PAGE_LIMIT,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/api/order/user", {
          params: { page, limit: PAGE_LIMIT },
        });
        if (data.success) {
          setOrders(data.orders || []);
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

    if (isAuthLoading) {
      return;
    }

    if (user) {
      void fetchOrders();
    } else {
      setOrders([]);
      setLoading(false);
    }
  }, [user, isAuthLoading, page]);

  return (
    <StorefrontShell>
      <div className="mx-auto mt-10 max-w-4xl">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          My Orders
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Track your recent organic grocery deliveries
        </p>

        {loading ? (
          <div className="mt-8 space-y-4">
            {Array.from({ length: 2 }, (_, i) => (
              <div
                key={i}
                className="h-44 animate-pulse rounded-2xl border border-gray-200 bg-gray-100"
              />
            ))}
          </div>
        ) : !user ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-200 py-16 text-center">
            <PackageCheck className="h-12 w-12 text-gray-300" />
            <p className="mt-3 text-base font-semibold text-gray-800">
              Sign in to view your orders
            </p>
            <button
              type="button"
              onClick={() => setShowUserLogin(true)}
              className="mt-5 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Sign In
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-200 py-16 text-center">
            <PackageCheck className="h-12 w-12 text-gray-300" />
            <p className="mt-3 text-base font-semibold text-gray-800">
              No orders found
            </p>
            <Link
              href="/products"
              className="mt-5 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-8 space-y-6">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-surface px-5 py-3.5 text-xs sm:text-sm text-gray-600">
                    <span className="font-mono text-xs text-gray-500">
                      Order #{order._id}
                    </span>
                    <div className="flex flex-wrap items-center gap-4">
                      <span>
                        Payment:{" "}
                        <strong className="text-gray-800">
                          {order.paymentType}
                        </strong>
                      </span>
                      <span>
                        Total:{" "}
                        <strong className="text-gray-900">
                          {currency}
                          {order.amount}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <div className="divide-y divide-gray-100 px-5">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
                      >
                        <div className="flex items-center gap-4">
                          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-primary/10 p-2">
                            {item.product?.image?.[0] && (
                              <Image
                                src={getOptimizedImageUrl(item.product.image[0], 160)}
                                alt={item.product.name}
                                fill
                                sizes="64px"
                                className="object-contain p-1.5"
                              />
                            )}
                          </div>
                          <div>
                            <h2 className="font-semibold text-gray-900">
                              {item.product?.name || "Product unavailable"}
                            </h2>
                            <p className="text-xs text-gray-500">
                              {item.product?.category} · Qty:{" "}
                              {item.quantity || 1}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-6 text-sm sm:text-right">
                          <div>
                            <span className="inline-block rounded-full bg-harvest-green/10 px-2.5 py-0.5 text-xs font-semibold text-harvest-green">
                              {order.status}
                            </span>
                            <p className="mt-1 text-xs text-gray-400">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <p className="font-bold text-primary">
                            {currency}
                            {(item.product?.offerPrice || 0) * item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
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
