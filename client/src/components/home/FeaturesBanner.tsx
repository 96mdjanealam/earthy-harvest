import { getImageProps } from "next/image";
import { BadgeDollarSign, Leaf, ShieldCheck, Truck } from "lucide-react";

const FEATURES = [
  {
    icon: Truck,
    title: "Fastest Delivery",
    description: "Groceries delivered to your door in under 30 minutes.",
  },
  {
    icon: Leaf,
    title: "Freshness Guaranteed",
    description: "Organic produce sourced directly from local farms.",
  },
  {
    icon: BadgeDollarSign,
    title: "Affordable Prices",
    description: "Honest farm-to-table pricing with daily offers.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted by Thousands",
    description: "Loved by 10,000+ happy households every week.",
  },
];

export default function FeaturesBanner() {
  const common = {
    alt: "Fresh organic produce",
    sizes: "(max-width: 767px) 100vw, 640px",
    quality: 80,
  };

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    width: 800,
    height: 600,
    src: "/images/bottom_banner_image.png",
  });

  const {
    props: { srcSet: mobileSrcSet, ...rest },
  } = getImageProps({
    ...common,
    width: 640,
    height: 400,
    src: "/images/bottom_banner_image_sm.png",
  });

  return (
    <section className="relative mt-20 overflow-hidden rounded-3xl border border-gray-200/80 bg-surface">
      <div className="grid items-center md:grid-cols-2">
        <div className="relative h-64 w-full md:h-full md:min-h-[380px]">
          <picture>
            <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
            <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
            <img {...rest} className="h-full w-full object-cover" />
          </picture>
        </div>

        <div className="p-6 sm:p-10 lg:p-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Why Earthy Harvest
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Why We Are the Best
          </h2>

          <div className="mt-6 space-y-5">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-gray-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
