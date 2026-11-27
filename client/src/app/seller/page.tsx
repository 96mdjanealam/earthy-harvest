"use client";

import React, { useState } from "react";
import { UploadCloud } from "lucide-react";
import toast from "react-hot-toast";
import { useAppContext } from "@/context/AppContext";
import { api, getErrorMessage } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";

export default function AddProductPage() {
  const { fetchProducts } = useAppContext();
  const [files, setFiles] = useState<(File | undefined)[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const selectedFiles = files.filter((f): f is File => Boolean(f));
    if (selectedFiles.length === 0) {
      toast.error("Please upload at least one product image");
      return;
    }

    try {
      setSubmitting(true);
      const productData = {
        name,
        description: description.split("\n").filter(Boolean),
        category,
        price: Number(price),
        offerPrice: Number(offerPrice),
      };

      const formData = new FormData();
      formData.append("productData", JSON.stringify(productData));
      selectedFiles.forEach((file) => formData.append("images", file));

      const { data } = await api.post("/api/product/add", formData);
      if (data.success) {
        toast.success(data.message);
        setName("");
        setDescription("");
        setCategory("");
        setPrice("");
        setOfferPrice("");
        setFiles([]);
        await fetchProducts();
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
    <div className="max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
      <h1 className="text-xl font-bold text-gray-900">Add New Product</h1>
      <p className="mt-1 text-sm text-gray-500">
        Upload product photos and details to publish to the store
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <p className="text-sm font-medium text-gray-700">Product Images</p>
          <div className="mt-2.5 flex flex-wrap gap-3">
            {Array.from({ length: 4 }, (_, index) => {
              const file = files[index];
              return (
                <label
                  key={index}
                  htmlFor={`image-${index}`}
                  className="flex h-24 w-24 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-gray-300 bg-gray-50 transition hover:border-primary"
                >
                  <input
                    id={`image-${index}`}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const next = [...files];
                      next[index] = e.target.files?.[0];
                      setFiles(next);
                    }}
                  />
                  {file ? (
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Preview ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <UploadCloud className="h-5 w-5 text-gray-400" />
                      <span className="mt-1 text-[11px] text-gray-400">
                        Upload
                      </span>
                    </>
                  )}
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="product-name"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Product Name
          </label>
          <input
            id="product-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Organic Hass Avocado (500g)"
            className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-800 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            required
          />
        </div>

        <div>
          <label
            htmlFor="product-description"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Description (one bullet per line)
          </label>
          <textarea
            id="product-description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Freshly harvested&#10;100% certified organic"
            className="w-full resize-none rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-800 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            required
          />
        </div>

        <div>
          <label
            htmlFor="product-category"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Category
          </label>
          <select
            id="product-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 focus:border-primary focus:outline-none"
            required
          >
            <option value="">Select Category</option>
            {CATEGORIES.map((item) => (
              <option key={item.path} value={item.path}>
                {item.path}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="product-price"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Regular Price
            </label>
            <input
              id="product-price"
              type="number"
              min="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0"
              className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-800 focus:border-primary focus:outline-none"
              required
            />
          </div>

          <div>
            <label
              htmlFor="offer-price"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Offer Price
            </label>
            <input
              id="offer-price"
              type="number"
              min="0"
              value={offerPrice}
              onChange={(e) => setOfferPrice(e.target.value)}
              placeholder="0"
              className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-800 focus:border-primary focus:outline-none"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl bg-primary px-8 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dull disabled:opacity-60 cursor-pointer"
        >
          {submitting ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}
