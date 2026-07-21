"use client";

import { ArrowRightIcon, ShoppingBagIcon } from "lucide-react";
import * as React from "react";

import { ProgressLink } from "@/components/navigation-progress";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const featuredCategories = [
  {
    title: "Daily Essentials",
    description: "Produk simpel buat dipakai setiap hari tanpa ribet.",
  },
  {
    title: "Home Picks",
    description: "Pilihan barang rumah yang rapi, fungsional, dan enak dilihat.",
  },
  {
    title: "Fresh Arrivals",
    description: "Dummy collection baru yang siap masuk ke keranjang.",
  },
];

const heroSlides = [
  {
    imageUrl:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1920&q=80",
    alt: "Modern retail store display",
  },
  {
    imageUrl:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1920&q=80",
    alt: "Shopping bags and clothing store",
  },
  {
    imageUrl:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1920&q=80",
    alt: "Online shopping desk setup",
  },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = React.useState(0);

  React.useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex flex-1 flex-col">
        <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden">
          {heroSlides.map((slide, index) => (
            <img
              key={slide.imageUrl}
              src={slide.imageUrl}
              alt={slide.alt}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={index === 0 ? "high" : "low"}
              className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${
                index === activeSlide ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-black/55" />
          <div className="relative mx-auto flex w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="flex max-w-2xl flex-col gap-6 text-white">
              <div className="flex w-fit items-center gap-2 rounded-md bg-white/10 px-3 py-1 text-sm">
                <ShoppingBagIcon className="size-4" />
                Belanja santai, checkout cepat
              </div>
              <div className="flex flex-col gap-4">
                <h1 className="text-4xl font-semibold sm:text-5xl lg:text-6xl">
                  E-Commerce
                </h1>
                <p className="max-w-xl text-base text-white/80 sm:text-lg">
                  Temukan produk dummy pilihan dengan tampilan bersih, stok
                  jelas, dan alur checkout yang gampang dipahami.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button nativeButton={false} render={<ProgressLink href="/produk" />}>
                  Lihat Produk
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
                <Button
                  variant="secondary"
                  nativeButton={false}
                  render={<ProgressLink href="/blog" />}
                >
                  Baca Blog
                </Button>
              </div>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center justify-center gap-2">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.imageUrl}
                type="button"
                className={`h-2.5 rounded-full transition-all ${
                  index === activeSlide
                    ? "w-8 bg-white"
                    : "w-2.5 bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Show slide ${index + 1}`}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        </section>

        <section className="border-t bg-background">
          <div className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-8 sm:px-6 md:grid-cols-3 lg:px-8">
            {featuredCategories.map((category) => (
              <Card key={category.title}>
                <CardHeader>
                  <CardTitle>{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
