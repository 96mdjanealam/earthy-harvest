"use client";

import React, { useEffect, useState } from "react";
import { Package } from "lucide-react";
import toast from "react-hot-toast";
import Pagination from "@/components/Pagination";
import { useAppContext } from "@/context/AppContext";
import { api, getErrorMessage } from "@/lib/api";
import type { Order, PaginationMeta } from "@/types";

const PAGE_LIMIT = 8;

export default function SellerOrdersPage() {
  const { currency } = useAppContext();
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
        const { data } = await api.get("/api/order/seller", {
          params: { page, limit: PAGE_LIMIT },
        });
        if (data.success) {
          setOrders(data.orders || []);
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
    };

    void fetchOrders();
  }, [page]);

  return (
    <div className="max-w-5xl">
      <h1 className="text-xl font-bold text-gray-900">Orders List</h1>
      <p className="mt-1 text-sm text-gray-500">
        Review incoming customer orders and payment status
      </p>

      {loading ? (
        <div className="mt-6 space-y-4">
          {Array.from({ length: 3 }, (_, i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-2xl border border-gray-200 bg-white"
            />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-gray-200 bg-white py-12 text-center text-sm text-gray-500">
          No orders yet.
        </div>
      ) : (
        <>
          <div className="mt-6 space-y-4">
            {orders.map((order) => (
              <div
                key={order._id}
                className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 md:grid-cols-[1.5fr_1.5fr_auto_1fr] md:items-center"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Package className="h-5 w-5" />
                  </div>
                  <div className="space-y-1 text-sm">
                    {order.items.map((item, idx) => (
                      <p key={idx} className="font-medium text-gray-900">
                        {item.product?.name || "Product"}{" "}
                        <span className="font-semibold text-primary">
                          × {item.quantity}
                        </span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="text-xs leading-relaxed text-gray-500">
                  <p className="font-semibold text-gray-800">
                    {order.address?.firstName} {order.address?.lastName}
                  </p>
                  <p>
                    {order.address?.street}, {order.address?.city}
                  </p>
                  <p>
                    {order.address?.state}, {order.address?.zipcode},{" "}
                    {order.address?.country}
                  </p>
                  <p>{order.address?.phone}</p>
                </div>

                <p className="text-lg font-bold text-gray-900">
                  {currency}
                  {order.amount}
                </p>

                <div className="space-y-1 text-xs text-gray-500 md:text-right">
                  <p>
                    Method:{" "}
                    <span className="font-semibold text-gray-800">
                      {order.paymentType}
                    </span>
                  </p>
                  <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 font-semibold ${
                      order.isPaid
                        ? "bg-harvest-green/10 text-harvest-green"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {order.isPaid ? "Paid" : "Pending"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            total={pagination.total}
            limit={pagination.limit}
            onPageChange={(nextPage) => setPage(nextPage)}
          />
        </>
      )}
    </div>
  );
}
