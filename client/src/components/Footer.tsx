"use client";

import Image from "next/image";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import { FOOTER_LINKS } from "@/lib/constants";

export default function Footer() {
  const { user } = useAppContext();

  return (
    <footer className="mt-24 border-t border-gray-200 bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/images/earthy_harvest_logo.png"
                alt="Earthy Harvest"
                width={36}
                height={36}
                className="h-9 w-auto object-contain"
              />
              <span className="text-xl font-bold tracking-tight text-[#4F772D]">
                Earthy <span className="text-primary">Harvest</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-500">
              We deliver fresh organic produce, artisan pantry staples, and
              everyday groceries straight from trusted farms to your kitchen.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:gap-14">
            {FOOTER_LINKS.map((section) => (
              <div key={section.title}>
                <h3 className="text-sm font-semibold text-gray-900">
                  {section.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-gray-500">
                  {section.links
                    .filter((link) => !(user && link.href === "/seller"))
                    .map((link) => (
                      <li key={link.text}>
                        <Link
                          href={link.href}
                          className="transition hover:text-primary"
                        >
                          {link.text}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Earthy Harvest. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
