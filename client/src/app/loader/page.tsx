"use client";

import React, { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useAppContext } from "@/context/AppContext";
import { api, getErrorMessage } from "@/lib/api";

function LoaderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next");
  const sessionId = searchParams.get("session_id");
  const { user, isAuthLoading, fetchUser } = useAppContext();

  useEffect(() => {
    if (!nextUrl || isAuthLoading) return;
    const target = nextUrl.startsWith("/") ? nextUrl : `/${nextUrl}`;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const finalize = async () => {
      if (sessionId && user) {
        try {
          await api.post("/api/order/verify-stripe", { sessionId });
          await fetchUser();
        } catch (error) {
          toast.error(getErrorMessage(error, "Could not verify payment"));
        }
        if (!cancelled) {
          router.replace(target);
        }
        return;
      }

      timer = setTimeout(() => {
        if (!cancelled) {
          router.replace(target);
        }
      }, 3500);
    };

    void finalize();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [nextUrl, sessionId, user, isAuthLoading, fetchUser, router]);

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
