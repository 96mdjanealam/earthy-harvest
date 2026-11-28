"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LogOut,
  Menu,
  Package,
  Search,
  ShoppingCart,
  Store,
  User as UserIcon,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAppContext } from "@/context/AppContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const {
    user,
    isSeller,
    setShowUserLogin,
    searchQuery,
    setSearchQuery,
    getCartCount,
    logoutUser,
    logoutSeller,
  } = useAppContext();

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim() && pathname !== "/products") {
      router.push("/products");
    }
  };

  const handleLogout = async () => {
    const ok = await logoutUser();
    if (ok) {
      setProfileOpen(false);
      setMobileOpen(false);
      router.push("/");
    }
  };

  const handleSellerLogout = async () => {
    const ok = await logoutSeller();
    if (ok) {
      setMobileOpen(false);
      router.push("/");
    }
  };

  const cartCount = getCartCount();

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 shrink-0"
        >
          <Image
            src="/images/earthy_harvest_logo.png"
            alt="Earthy Harvest"
            width={36}
            height={36}
            priority
            className="h-8 w-auto object-contain sm:h-9"
          />
          <span className="text-lg font-bold tracking-tight text-[#4F772D] sm:text-2xl">
            Earthy <span className="text-primary">Harvest</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-gray-600 lg:flex">
          <Link
            href="/"
            className={`transition hover:text-primary ${
              pathname === "/" ? "text-primary font-semibold" : ""
            }`}
          >
            Home
          </Link>
          <Link
            href="/products"
            onClick={() => setSearchQuery("")}
            className={`transition hover:text-primary ${
              pathname.startsWith("/products") ? "text-primary font-semibold" : ""
            }`}
          >
            All Products
          </Link>
          {!user && (
            <Link
              href="/seller"
              className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 transition hover:border-primary/40 hover:text-primary"
            >
              <Store className="h-3.5 w-3.5" />
              Seller Portal
            </Link>
          )}
        </nav>

        {/* Search + Actions */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Desktop Search */}
          <div className="hidden items-center gap-2 rounded-full border border-gray-200 bg-gray-50/80 px-3.5 py-2 text-sm transition focus-within:border-primary focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/15 md:flex">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search organic groceries..."
              className="w-44 bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none lg:w-56"
            />
          </div>

          {/* Cart */}
          <button
            type="button"
            onClick={() => router.push("/cart")}
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition hover:border-primary/40 hover:text-primary cursor-pointer"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold text-white shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Auth */}
          <div className="hidden sm:block">
            {isSeller ? (
              <button
                type="button"
                onClick={handleSellerLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Seller Logout
              </button>
            ) : !user ? (
              <button
                type="button"
                onClick={() => setShowUserLogin(true)}
                className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary-dull cursor-pointer"
              >
                Sign In
              </button>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:border-primary/40 cursor-pointer"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <UserIcon className="h-4 w-4" />
                  </span>
                  <span className="max-w-24 truncate">{user.name}</span>
                </button>

                {profileOpen && (
                  <div
                    onMouseLeave={() => setProfileOpen(false)}
                    className="absolute right-0 mt-2 w-48 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg"
                  >
                    <Link
                      href="/my-orders"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-700 transition hover:bg-primary/10 hover:text-primary"
                    >
                      <Package className="h-4 w-4" />
                      My Orders
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-red-600 transition hover:bg-red-50 cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-700 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 lg:hidden">
          <div className="mb-3 flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent text-sm text-gray-700 focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1 text-sm font-medium text-gray-700">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 hover:bg-gray-100"
            >
              Home
            </Link>
            <Link
              href="/products"
              onClick={() => {
                setSearchQuery("");
                setMobileOpen(false);
              }}
              className="rounded-lg px-3 py-2.5 hover:bg-gray-100"
            >
              All Products
            </Link>
            {user && (
              <Link
                href="/my-orders"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 hover:bg-gray-100"
              >
                My Orders
              </Link>
            )}
            {!user && (
              <Link
                href="/seller"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 hover:bg-gray-100"
              >
                Seller Portal
              </Link>
            )}
          </div>
          <div className="mt-3 border-t border-gray-100 pt-3">
            {isSeller ? (
              <button
                type="button"
                onClick={handleSellerLogout}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-2.5 text-sm font-medium text-red-600 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Seller Logout
              </button>
            ) : !user ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setShowUserLogin(true);
                }}
                className="w-full rounded-xl bg-primary py-2.5 text-sm font-medium text-white transition hover:bg-primary-dull cursor-pointer"
              >
                Sign In
              </button>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-2.5 text-sm font-medium text-red-600 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Logout ({user.name})
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
