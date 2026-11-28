"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ClipboardList,
  ListOrdered,
  LogOut,
  PlusCircle,
} from "lucide-react";
import SellerLogin from "@/components/seller/SellerLogin";
import { useAppContext } from "@/context/AppContext";

const SIDEBAR_LINKS = [
  { name: "Add Product", href: "/seller", icon: PlusCircle },
  { name: "Product List", href: "/seller/product-list", icon: ListOrdered },
  { name: "Orders", href: "/seller/orders", icon: ClipboardList },
];

export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isSeller, isAuthLoading, logoutUser, logoutSeller } =
    useAppContext();
  const pathname = usePathname();
  const router = useRouter();

  if (isAuthLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface text-sm text-gray-500">
        Checking session...
      </div>
    );
  }

  if (user && !isSeller) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface px-4">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-lg">
          <h1 className="text-xl font-bold text-gray-900">
            Customer Session Active
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            You are currently signed in as{" "}
            <span className="font-semibold text-gray-900">{user.email}</span>.
            Please log out of your customer account before accessing the Seller
            Portal.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Back to Store
            </Link>
            <button
              type="button"
              onClick={() => void logoutUser()}
              className="flex-1 rounded-xl bg-red-600 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 cursor-pointer"
            >
              Logout Customer
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isSeller) {
    return <SellerLogin />;
  }

  const handleLogout = async () => {
    const ok = await logoutSeller();
    if (ok) {
      router.push("/");
    }
  };

  return (
    <div className="flex h-dvh flex-col bg-surface">
      {/* Top Navbar */}
      <header className="flex shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/images/earthy_harvest_logo.png"
            alt="Earthy Harvest"
            width={36}
            height={36}
            className="h-9 w-auto object-contain"
          />
          <span className="text-xl font-bold tracking-tight text-harvest-green sm:text-2xl">
            Earthy <span className="text-primary">Harvest</span>
          </span>
        </Link>

        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span className="hidden sm:inline font-medium">Seller Admin</span>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5 text-xs font-semibold text-gray-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        <aside className="flex w-14 shrink-0 flex-col border-r border-gray-200 bg-white pt-4 sm:w-16 md:w-60">
          {SIDEBAR_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.name}
                className={`flex items-center justify-center gap-3 px-3 py-3 text-sm font-medium transition md:justify-start md:px-4 ${
                  isActive
                    ? "border-r-4 border-primary bg-primary/10 text-primary"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="hidden md:inline">{item.name}</span>
              </Link>
            );
          })}
        </aside>

        <main className="no-scrollbar flex-1 overflow-y-auto p-3 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
