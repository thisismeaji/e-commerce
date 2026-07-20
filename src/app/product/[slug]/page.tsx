import { notFound } from "next/navigation";

import { ProgressLink } from "@/components/navigation-progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  formatCurrency,
  getProductBySlug,
  getProductSlug,
  products,
} from "@/lib/dashboard-dummy-data";

export function generateStaticParams() {
  return products.map((product) => ({
    slug: getProductSlug(product.name),
  }));
}

export default async function ProductCheckoutPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const imageUrl = product.imageUrl.replace("w=96", "w=960");
  const isAvailable = product.status === "Active" && product.stock > 0;
  const subtotal = product.price;
  const shipping = 5;
  const total = subtotal + shipping;

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 py-6 sm:p-6 lg:p-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <Card>
            <img
              src={imageUrl}
              alt={product.name}
              className="aspect-square w-full object-cover sm:aspect-video lg:aspect-square"
            />
          </Card>

          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <CardTitle>{product.name}</CardTitle>
                    <CardDescription>{product.category}</CardDescription>
                  </div>
                  <Badge variant="outline">
                    {getStatusLabel(product.status)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="text-3xl font-semibold">
                  {formatCurrency(product.price)}
                </div>
                <p className="text-sm text-muted-foreground">
                  Produk dummy untuk alur pembayaran. Data produk ini tersambung
                  dari daftar produk dashboard.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <ProductMeta label="ID Produk" value={product.id} />
                  <ProductMeta label="Stok" value={`${product.stock}`} />
                  <ProductMeta label="Dibuat" value={product.createdDate} />
                  <ProductMeta label="Kategori" value={product.category} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pembayaran</CardTitle>
                <CardDescription>Tinjau ringkasan pesanan.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-3 text-sm">
                  <SummaryRow label="Subtotal" value={formatCurrency(subtotal)} />
                  <SummaryRow label="Pengiriman" value={formatCurrency(shipping)} />
                  <div className="border-t pt-3">
                    <SummaryRow label="Total" value={formatCurrency(total)} />
                  </div>
                </div>
                {isAvailable ? (
                  <Button
                    className="w-full"
                    nativeButton={false}
                    render={<ProgressLink href={`/checkout/${slug}`} />}
                  >
                    Lanjut ke Pembayaran
                  </Button>
                ) : (
                  <Button className="w-full" disabled>
                    Tidak Tersedia
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}

function getStatusLabel(status: string) {
  const labels: Record<string, string> = {
    Active: "Aktif",
    Draft: "Draf",
    "Out of Stock": "Stok Habis",
  };

  return labels[status] ?? status;
}

function ProductMeta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
