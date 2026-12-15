import Image from "next/image";

import { buttonStyles } from "@/components/ui/Button";

const HERO_IMAGES = {
  laptop:
    "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/1.webp",
  headphones:
    "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp",
  personalCare:
    "https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp",
};

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden bg-surface">
      <div className="container-page grid pt-10 md:min-h-[41.44rem] md:grid-cols-2 md:items-center md:gap-6 md:pt-0">
        <div className="relative z-10 min-w-0 md:py-16">
          <h1
            id="hero-heading"
            className="max-w-[36rem] font-display text-hero leading-[0.94] text-foreground md:leading-none"
          >
            DISCOVER YOUR NEXT FAVORITE.
          </h1>
          <p className="mt-5 max-w-[34rem] text-secondary leading-5 text-muted-foreground md:mt-8 md:text-body md:leading-[1.38]">
            Explore a world of quality products, from everyday essentials to the
            latest technology.
          </p>
          <div className="mt-6 md:mt-8">
            <a
              href="#products"
              className={buttonStyles({ size: "lg", className: "w-full md:w-[13.13rem]" })}
            >
              Shop Now
            </a>
          </div>
        </div>

        <div
          aria-label="A selection of technology and everyday essentials"
          className="relative mt-6 h-[25rem] min-w-0 sm:h-[28rem] md:mt-0 md:h-[36rem] lg:h-[41.44rem]"
        >
          <div className="absolute bottom-[3%] left-0 h-[64%] w-full">
            <Image
              fill
              src={HERO_IMAGES.laptop}
              alt="Open laptop in space grey"
              sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1239px) 50vw, 580px"
              loading="eager"
              className="object-contain"
            />
          </div>
          <div className="absolute left-[4%] top-[5%] h-[54%] w-[60%]">
            <Image
              fill
              src={HERO_IMAGES.headphones}
              alt="Silver over-ear headphones"
              sizes="(max-width: 767px) 60vw, 350px"
              loading="eager"
              className="object-contain"
            />
          </div>
          <div className="absolute bottom-[16%] right-0 h-[46%] w-[26%]">
            <Image
              fill
              src={HERO_IMAGES.personalCare}
              alt="Moisturizing body wash"
              sizes="(max-width: 767px) 26vw, 160px"
              className="object-contain"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute right-[2%] top-[5%] text-7xl leading-none text-foreground lg:text-8xl"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="absolute left-0 top-[48%] text-4xl leading-none text-foreground lg:text-5xl"
          >
            ✦
          </span>
        </div>
      </div>
    </section>
  );
}

