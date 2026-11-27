"use client";

import React, { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

function LoaderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next");

  useEffect(() => {
    if (!nextUrl) return;
    const target = nextUrl.startsWith("/") ? nextUrl : `/${nextUrl}`;
    const timer = setTimeout(() => {
      router.replace(target);
    }, 3500);
    return () => clearTimeout(timer);
  }, [nextUrl, router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
      <p className="text-sm font-medium text-gray-600">
        Confirming your payment, please wait...
      </p>
    </div>
  );
}

export default function LoaderPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      }
    >
      <LoaderContent />
    </Suspense>
  );
}
