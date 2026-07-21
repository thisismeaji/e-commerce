import { ArrowRightIcon, PackageCheckIcon } from "lucide-react";

import { ProgressLink } from "@/components/navigation-progress";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const aboutHighlights = [
  {
    title: "Simple Catalog",
    description: "Produk dummy disusun rapi supaya alur belanja mudah dites.",
  },
  {
    title: "Fast Checkout",
    description: "Pembeli bisa langsung masuk ke keranjang dan checkout.",
  },
  {
    title: "Admin Ready",
    description: "Dashboard membantu melihat produk, order, customer, dan blog.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex flex-1 flex-col">
        <section className="relative flex min-h-[calc(85svh-4rem)] items-center overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1920&q=80"
            alt=""
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="relative mx-auto flex w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="flex max-w-2xl flex-col gap-6 text-white">
              <div className="flex w-fit items-center gap-2 rounded-md bg-white/10 px-3 py-1 text-sm">
                <PackageCheckIcon className="size-4" />
                Dibuat untuk demo toko online
              </div>
              <div className="flex flex-col gap-4">
                <h1 className="text-4xl font-semibold sm:text-5xl lg:text-6xl">
                  About E-Commerce
                </h1>
                <p className="max-w-xl text-base text-white/80 sm:text-lg">
                  Platform dummy untuk menampilkan katalog produk, simulasi
                  checkout, dan dashboard pengelolaan toko dalam satu alur yang
                  bersih.
                </p>
              </div>
              <Button nativeButton={false} render={<ProgressLink href="/produk" />}>
                Jelajahi Produk
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </div>
        </section>

        <section className="border-t bg-background">
          <div className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-8 sm:px-6 md:grid-cols-3 lg:px-8">
            {aboutHighlights.map((highlight) => (
              <Card key={highlight.title}>
                <CardHeader>
                  <CardTitle>{highlight.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {highlight.description}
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
