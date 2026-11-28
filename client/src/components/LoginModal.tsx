"use client";

import React, { useEffect, useRef, useState } from "react";
import { Lock, Mail, User as UserIcon, X } from "lucide-react";
import toast from "react-hot-toast";
import { useAppContext } from "@/context/AppContext";
import { api, getErrorMessage } from "@/lib/api";

export default function LoginModal() {
  const {
    showUserLogin,
    setShowUserLogin,
    fetchUser,
    isSeller,
    setIsSeller,
  } = useAppContext();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (showUserLogin) {
      if (isSeller) {
        toast.error("Please log out of the Seller Portal before signing in as a customer");
        setShowUserLogin(false);
        return;
      }
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [showUserLogin, isSeller, setShowUserLogin]);

  // Light-dismiss fallback for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSeller) {
      toast.error("Please log out of the Seller Portal before signing in as a customer");
      setShowUserLogin(false);
      return;
    }
    try {
      setSubmitting(true);
      const payload =
        mode === "register" ? { name, email, password } : { email, password };
      const { data } = await api.post(`/api/user/${mode}`, payload);
      if (data.success) {
        setIsSeller(false);
        await fetchUser();
        setName("");
        setEmail("");
        setPassword("");
        toast.success(mode === "login" ? "Welcome back!" : "Account created!");
        setShowUserLogin(false);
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
    <dialog
      ref={dialogRef}
      aria-labelledby="auth-dialog-title"
      onClose={() => setShowUserLogin(false)}
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-gray-200 bg-white p-0 shadow-2xl"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={() => setShowUserLogin(false)}
          aria-label="Close sign in dialog"
          className="absolute right-4 top-4 rounded-full p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <h1
          id="auth-dialog-title"
          className="text-center text-2xl font-semibold text-gray-900"
        >
          <span className="text-primary">
            {mode === "login" ? "Welcome" : "Create"}
          </span>{" "}
          {mode === "login" ? "Back" : "Account"}
        </h1>
        <p className="mt-1 text-center text-sm text-gray-500">
          {mode === "login"
            ? "Sign in to manage your cart and orders"
            : "Join Earthy Harvest for fresh organic deliveries"}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "register" && (
            <div>
              <label
                htmlFor="auth-name"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Full Name
              </label>
              <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 py-2.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
                <UserIcon className="h-4 w-4 text-gray-400" />
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full text-sm text-gray-800 focus:outline-none"
                  autoFocus={mode === "register"}
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Email Address
            </label>
            <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 py-2.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
              <Mail className="h-4 w-4 text-gray-400" />
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full text-sm text-gray-800 focus:outline-none"
                autoFocus={mode === "login"}
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 py-2.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
              <Lock className="h-4 w-4 text-gray-400" />
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full text-sm text-gray-800 focus:outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dull disabled:opacity-60 cursor-pointer"
          >
            {submitting
              ? "Please wait..."
              : mode === "register"
              ? "Create Account"
              : "Sign In"}
          </button>
        </form>

        <div className="mt-5 space-y-2 text-center text-sm text-gray-500">
          {mode === "login" && (
            <button
              type="button"
              onClick={() => {
                setEmail("user@gmail.com");
                setPassword("123456");
              }}
              className="text-xs font-medium text-gray-500 underline hover:text-primary cursor-pointer"
            >
              Fill demo user credentials
            </button>
          )}
          <p>
            {mode === "register"
              ? "Already have an account? "
              : "Don't have an account? "}
            <button
              type="button"
              onClick={() =>
                setMode((prev) => (prev === "login" ? "register" : "login"))
              }
              className="font-semibold text-primary hover:underline cursor-pointer"
            >
              {mode === "register" ? "Sign in" : "Sign up"}
            </button>
          </p>
        </div>
      </div>
    </dialog>
  );
}
