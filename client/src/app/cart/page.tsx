"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";
import StorefrontShell from "@/components/StorefrontShell";
import { useAppContext } from "@/context/AppContext";
import { api, getErrorMessage } from "@/lib/api";
import { getOptimizedImageUrl } from "@/lib/image";
import type { Address, Product } from "@/types";

interface CartLine extends Product {
  quantity: number;
}

export default function CartPage() {
  const {
    products,
    currency,
    cartItems,
    setCartItems,
    minusFromCart,
    getCartCount,
    updateCartItem,
    getCartAmount,
    deleteFromCart,
    addToCart,
    user,
    isSeller,
    setShowUserLogin,
  } = useAppContext();

  const router = useRouter();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [showAddressMenu, setShowAddressMenu] = useState(false);
  const [paymentOption, setPaymentOption] = useState<"COD" | "Online">("COD");
  const [placingOrder, setPlacingOrder] = useState(false);

  const cartArray = useMemo<CartLine[]>(() => {
    if (!products.length || !cartItems) return [];
    const list: CartLine[] = [];
    for (const key in cartItems) {
      const product = products.find((item) => item._id === key);
      if (product && cartItems[key] > 0) {
        list.push({ ...product, quantity: cartItems[key] });
      }
    }
    return list;
  }, [products, cartItems]);

  useEffect(() => {
    const fetchAddresses = async () => {
      try {
        const { data } = await api.get("/api/address/get");
        if (data.success && Array.isArray(data.addresses)) {
          setAddresses(data.addresses);
          if (data.addresses.length > 0) {
            setSelectedAddress(data.addresses[0]);
          }
        }
      } catch (error) {
        toast.error(getErrorMessage(error));
      }
    };

    if (user) {
      void fetchAddresses();
    } else {
      setAddresses([]);
      setSelectedAddress(null);
    }
  }, [user]);

  const placeOrder = async () => {
    if (isSeller) {
      toast.error("Please log out of the Seller Portal to place a customer order");
      return;
    }
    if (!user) {
      setShowUserLogin(true);
      return;
    }
    if (!selectedAddress) {
      toast.error("Please select a delivery address");
      return;
    }
    if (cartArray.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    try {
      setPlacingOrder(true);
      const items = cartArray.map((item) => ({
        product: item._id,
        quantity: item.quantity,
      }));

      if (paymentOption === "COD") {
        const { data } = await api.post("/api/order/cod", {
          items,
          address: selectedAddress._id,
        });
        if (data.success) {
          toast.success(data.message);
          setCartItems({});
          router.push("/my-orders");
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await api.post("/api/order/stripe", {
          items,
          address: selectedAddress._id,
        });
        if (data.success && data.url) {
          window.location.replace(data.url);
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setPlacingOrder(false);
    }
  };

  const subtotal = getCartAmount();
  const tax = Math.floor(subtotal * 0.02 * 100) / 100;
  const total = Math.floor((subtotal + tax) * 100) / 100;

  return (
    <StorefrontShell>
      <div className="mt-10">
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Shopping Cart
          </h1>
          <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
            {getCartCount()} items
          </span>
        </div>

        {cartArray.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-200 py-16 text-center">
            <ShoppingBag className="h-12 w-12 text-gray-300" />
            <h2 className="mt-4 text-lg font-semibold text-gray-800">
              Your cart is empty
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Add fresh organic groceries to get started.
            </p>
            <Link
              href="/products"
              className="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dull"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-start">
            {/* Cart Items */}
            <div className="flex-1 divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white px-5">
              {cartArray.map((product) => (
                <div
                  key={product._id}
                  className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/products/${product.category.toLowerCase()}/${product._id}`}
                      className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 p-2"
                    >
                      <Image
                        src={getOptimizedImageUrl(product.image[0], 200)}
                        alt={product.name}
                        fill
                        sizes="80px"
                        className="object-contain p-1.5"
                      />
                    </Link>
                    <div>
                      <Link
                        href={`/products/${product.category.toLowerCase()}/${product._id}`}
                        className="font-semibold text-gray-900 hover:text-primary"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-gray-500">
                        Unit Price: {currency}
                        {product.offerPrice}
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                        <span>Qty:</span>
                        <select
                          value={product.quantity}
                          onChange={(e) =>
                            updateCartItem(product._id, Number(e.target.value))
                          }
                          className="rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 text-xs font-medium text-gray-700 focus:border-primary focus:outline-none"
                        >
                          {Array.from(
                            { length: Math.max(9, product.quantity) },
                            (_, i) => (
                              <option key={i + 1} value={i + 1}>
                                {i + 1}
                              </option>
                            )
                          )}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-6 sm:justify-end">
                    <p className="text-base font-bold text-gray-900">
                      {currency}
                      {product.offerPrice * product.quantity}
                    </p>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => minusFromCart(product._id)}
                        aria-label="Decrease quantity"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-100 cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(product._id)}
                        aria-label="Increase quantity"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-100 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteFromCart(product._id)}
                        aria-label="Remove item"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-500 transition hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="w-full rounded-2xl border border-gray-200 bg-surface p-6 lg:w-96">
              <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
              <hr className="my-4 border-gray-200" />

              {/* Delivery Address */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-600">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    Delivery Address
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAddressMenu((prev) => !prev)}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Change
                  </button>
                </div>

                <div className="relative mt-2">
                  <p className="rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-600">
                    {selectedAddress
                      ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country}`
                      : "No shipping address selected"}
                  </p>

                  {showAddressMenu && (
                    <div className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-56 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-lg">
                      {addresses.map((address) => (
                        <button
                          type="button"
                          key={address._id}
                          onClick={() => {
                            setSelectedAddress(address);
                            setShowAddressMenu(false);
                          }}
                          className="block w-full px-3.5 py-2.5 text-left text-xs text-gray-600 transition hover:bg-gray-50 cursor-pointer"
                        >
                          {address.street}, {address.city}, {address.state},{" "}
                          {address.country}
                        </button>
                      ))}
                      <Link
                        href="/add-address"
                        className="block border-t border-gray-100 px-3.5 py-2.5 text-center text-xs font-semibold text-primary hover:bg-primary/5"
                      >
                        + Add New Address
                      </Link>
                    </div>
                  )}
                </div>
              </div>

              {/* Payment Method */}
              <div className="mt-5">
                <label
                  htmlFor="payment-method"
                  className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
                >
                  Payment Method
                </label>
                <select
                  id="payment-method"
                  value={paymentOption}
                  onChange={(e) =>
                    setPaymentOption(e.target.value as "COD" | "Online")
                  }
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-700 focus:border-primary focus:outline-none"
                >
                  <option value="COD">Cash On Delivery</option>
                  <option value="Online">Online Payment (Stripe)</option>
                </select>
              </div>

              <hr className="my-5 border-gray-200" />

              <div className="space-y-2.5 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900">
                    {currency}
                    {subtotal}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium text-harvest-green">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (2%)</span>
                  <span className="font-medium text-gray-900">
                    {currency}
                    {tax}
                  </span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-bold text-gray-900">
                  <span>Total</span>
                  <span>
                    {currency}
                    {total}
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={placingOrder}
                onClick={placeOrder}
                className="mt-6 w-full rounded-xl bg-primary py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dull disabled:opacity-60 cursor-pointer"
              >
                {placingOrder
                  ? "Processing..."
                  : paymentOption === "COD"
                  ? "Place Order"
                  : "Proceed to Checkout"}
              </button>
            </aside>
          </div>
        )}

        <Link
          href="/products"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Continue Shopping
        </Link>
      </div>
    </StorefrontShell>
  );
}
