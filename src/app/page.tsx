"use client";

import * as React from "react";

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
    imageUrl: "/baner1.png",
    alt: "Banner 1",
  },
  {
    imageUrl: "/baner2.png",
    alt: "Banner 2",
  },
  {
    imageUrl: "/baner3.png",
    alt: "Banner 3",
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
        <section className="pt-6 sm:pt-8">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative aspect-[16/7] w-full overflow-hidden rounded-xl">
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
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center justify-center gap-2">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.imageUrl}
                    type="button"
                    className={`h-2 rounded-full bg-background transition-all ${
                      index === activeSlide ? "w-6 opacity-100" : "w-2 opacity-60"
                    }`}
                    aria-label={`Show banner ${index + 1}`}
                    onClick={() => setActiveSlide(index)}
                  />
                ))}
              </div>
            </div>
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
