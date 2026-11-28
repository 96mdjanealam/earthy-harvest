"use client";

import React, { useState } from "react";
import { Lock, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { useAppContext } from "@/context/AppContext";
import { api, getErrorMessage } from "@/lib/api";

export default function SellerLogin() {
  const { user, setUser, setIsSeller, setCartItems } = useAppContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      toast.error("Please log out of your customer account before signing in as seller");
      return;
    }
    try {
      setSubmitting(true);
      const { data } = await api.post("/api/seller/login", { email, password });
      if (data.success) {
        setUser(null);
        setCartItems({});
        setIsSeller(true);
        toast.success("Logged in as seller");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-lg"
      >
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            <span className="text-primary">Seller</span> Portal
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Sign in to manage products and customer orders
          </p>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="seller-email"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 py-2.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
              <Mail className="h-4 w-4 text-gray-400" />
              <input
                id="seller-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@earthyharvest.com"
                className="w-full text-sm text-gray-800 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="seller-password"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 py-2.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
              <Lock className="h-4 w-4 text-gray-400" />
              <input
                id="seller-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full text-sm text-gray-800 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                setEmail("admin@123.com");
                setPassword("admin123");
              }}
              className="text-xs font-medium text-gray-500 underline hover:text-primary cursor-pointer"
            >
              Fill seller credentials
            </button>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dull disabled:opacity-60 cursor-pointer"
          >
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </div>
      </form>
    </div>
  );
}
