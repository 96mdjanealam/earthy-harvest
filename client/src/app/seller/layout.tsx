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
import toast from "react-hot-toast";
import SellerLogin from "@/components/seller/SellerLogin";
import { useAppContext } from "@/context/AppContext";
import { api, getErrorMessage } from "@/lib/api";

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
  const { isSeller, setIsSeller } = useAppContext();
  const pathname = usePathname();
  const router = useRouter();

  if (!isSeller) {
    return <SellerLogin />;
  }

  const handleLogout = async () => {
    try {
      const { data } = await api.get("/api/seller/logout");
      if (data.success) {
        setIsSeller(false);
        toast.success(data.message);
        router.push("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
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
