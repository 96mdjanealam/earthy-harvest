import Image from "next/image";
import Link from "next/link";
import { CATEGORIES } from "@/lib/constants";

export default function CategoriesSection() {
  return (
    <section className="mt-16">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Shop by Category
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Browse curated essentials across every aisle
          </p>
        </div>
        <Link
          href="/products"
          className="text-sm font-semibold text-primary hover:underline"
        >
          View all
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {CATEGORIES.map((category) => (
          <Link
            key={category.path}
            href={`/products/${category.path.toLowerCase()}`}
            style={{ backgroundColor: category.bgColor }}
            className="group flex flex-col items-center justify-center rounded-2xl border border-black/5 p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="relative flex h-20 w-20 items-center justify-center">
              <Image
                src={category.image}
                alt={category.text}
                fill
                sizes="80px"
                className="object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <p className="mt-3 text-sm font-semibold text-gray-800">
              {category.text}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
