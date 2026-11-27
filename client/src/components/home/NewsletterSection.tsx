"use client";

import React, { useState } from "react";
import { Mail } from "lucide-react";
import toast from "react-hot-toast";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed! Watch your inbox for fresh deals.");
    setEmail("");
  };

  return (
    <section
      id="newsletter"
      className="mt-20 rounded-3xl border border-gray-200/80 bg-gradient-to-br from-surface via-white to-primary/5 px-6 py-14 text-center sm:px-12"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Mail className="h-6 w-6" />
      </div>
      <h2 className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
        Never Miss a Deal
      </h2>
      <p className="mx-auto mt-2 max-w-lg text-sm text-gray-500 sm:text-base">
        Subscribe to get weekly seasonal harvest alerts, exclusive discounts, and
        organic recipes straight to your inbox.
      </p>

      <form
        onSubmit={handleSubscribe}
        className="mx-auto mt-7 flex max-w-md flex-col gap-2.5 sm:flex-row"
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          required
          className="flex-1 rounded-full border border-gray-300 bg-white px-5 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        />
        <button
          type="submit"
          className="rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dull cursor-pointer"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
}
