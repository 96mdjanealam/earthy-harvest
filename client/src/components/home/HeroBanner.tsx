import Link from "next/link";
import { getImageProps } from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroBanner() {
  const common = {
    alt: "Fresh organic harvest banner",
    sizes: "(max-width: 767px) 100vw, 1280px",
    priority: true,
    quality: 80,
  };

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    width: 1400,
    height: 500,
    src: "/images/main_banner_bg.png",
  });

  const {
    props: { srcSet: mobileSrcSet, ...rest },
  } = getImageProps({
    ...common,
    width: 768,
    height: 460,
    src: "/images/main_banner_bg_sm.png",
  });

  return (
    <section className="relative mt-6 overflow-hidden rounded-3xl border border-gray-200/70 bg-surface">
      <picture>
        <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
        <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
        <img
          {...rest}
          className="h-[460px] w-full object-cover md:h-[440px] lg:h-[500px]"
        />
      </picture>

      <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-black/60 via-black/20 to-transparent px-5 pb-8 text-center sm:px-8 sm:pb-12 md:items-start md:justify-center md:bg-gradient-to-r md:from-white/90 md:via-white/65 md:to-transparent md:px-14 md:pb-0 md:text-left lg:px-20">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3.5 py-1 text-xs font-semibold text-primary backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5" />
          100% Farm Fresh &amp; Organic
        </span>

        <h1 className="mt-3 max-w-lg text-2xl font-bold leading-tight tracking-tight text-white sm:mt-4 sm:text-3xl md:text-5xl md:text-gray-900">
          Freshness You Can Trust,{" "}
          <span className="text-primary">Savings</span> You&apos;ll Love.
        </h1>

        <p className="mt-2.5 max-w-md text-xs text-gray-200 sm:mt-3 sm:text-sm md:text-base md:text-gray-600">
          Hand-picked seasonal produce, dairy, and pantry staples delivered to
          your doorstep in under 30 minutes.
        </p>

        <div className="mt-5 flex w-full flex-col items-center gap-2.5 sm:mt-7 sm:w-auto sm:flex-row sm:gap-3">
          <Link
            href="/products"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-primary-dull sm:w-auto"
          >
            Shop Now
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/products/vegetables"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/85 px-6 py-3 text-sm font-semibold text-gray-800 backdrop-blur-sm transition hover:bg-white sm:w-auto md:border-gray-300"
          >
            Explore Deals
          </Link>
        </div>
      </div>
    </section>
  );
}
