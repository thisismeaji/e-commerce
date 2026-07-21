import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex flex-1 flex-col">
        <section className="flex items-center pt-[64px] sm:pt-[96px]">
          <div className="mx-auto flex w-full max-w-7xl justify-center">
            <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
              <h1 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
                Tentang Kami
              </h1>
              <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
                Platform dummy untuk menampilkan katalog produk, simulasi checkout, dan dashboard pengelolaan toko dalam satu alur yang bersih.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
