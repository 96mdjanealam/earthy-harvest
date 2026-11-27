"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import StorefrontShell from "@/components/StorefrontShell";
import { useAppContext } from "@/context/AppContext";
import { api, getErrorMessage } from "@/lib/api";

export default function AddAddressPage() {
  const { user } = useAppContext();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  useEffect(() => {
    if (!user) {
      router.replace("/cart");
    }
  }, [user, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const { data } = await api.post("/api/address/add", {
        address: {
          ...address,
          zipcode: Number(address.zipcode),
        },
      });
      if (data.success) {
        toast.success(data.message);
        router.push("/cart");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15";

  return (
    <StorefrontShell>
      <div className="mt-10">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Add Shipping <span className="text-primary">Address</span>
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Save a delivery address for faster checkout
        </p>

        <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                name="firstName"
                type="text"
                placeholder="First Name"
                value={address.firstName}
                onChange={handleChange}
                className={inputClass}
                required
              />
              <input
                name="lastName"
                type="text"
                placeholder="Last Name"
                value={address.lastName}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={address.email}
              onChange={handleChange}
              className={inputClass}
              required
            />

            <input
              name="street"
              type="text"
              placeholder="Street Address"
              value={address.street}
              onChange={handleChange}
              className={inputClass}
              required
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                name="city"
                type="text"
                placeholder="City"
                value={address.city}
                onChange={handleChange}
                className={inputClass}
                required
              />
              <input
                name="state"
                type="text"
                placeholder="State"
                value={address.state}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                name="zipcode"
                type="number"
                placeholder="Zipcode"
                value={address.zipcode}
                onChange={handleChange}
                className={inputClass}
                required
              />
              <input
                name="country"
                type="text"
                placeholder="Country"
                value={address.country}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <input
              name="phone"
              type="tel"
              placeholder="Phone Number"
              value={address.phone}
              onChange={handleChange}
              className={inputClass}
              required
            />

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dull disabled:opacity-60 cursor-pointer"
            >
              {submitting ? "Saving..." : "Save Address"}
            </button>
          </form>

          <div className="flex justify-center md:justify-end">
            <Image
              src="/images/add_address_image.svg"
              alt="Add shipping address"
              width={420}
              height={420}
              className="max-w-sm w-full h-auto"
            />
          </div>
        </div>
      </div>
    </StorefrontShell>
  );
}
