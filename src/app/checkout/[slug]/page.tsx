import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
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

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const imageUrl = product.imageUrl.replace("w=96", "w=480");
  const subtotal = product.price;
  const shipping = 5;
  const tax = subtotal * 0.11;
  const total = subtotal + shipping + tax;

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold">Pembayaran</h1>
          <p className="text-muted-foreground">
            Lengkapi data untuk menyelesaikan pesanan.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
          <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Informasi Pembeli</CardTitle>
              <CardDescription>Data kontak pembeli.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="first-name">Nama Depan</FieldLabel>
                    <Input id="first-name" placeholder="Nama depan" />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="last-name">Nama Belakang</FieldLabel>
                    <Input id="last-name" placeholder="Nama belakang" />
                  </Field>
                </div>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input id="email" type="email" placeholder="nama@example.com" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="phone">Nomor Telepon</FieldLabel>
                  <Input id="phone" type="tel" placeholder="Nomor telepon" />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Alamat Pengiriman</CardTitle>
              <CardDescription>Alamat tujuan pengiriman.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="address">Alamat</FieldLabel>
                  <Input id="address" placeholder="Alamat lengkap" />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="city">Kota</FieldLabel>
                    <Input id="city" placeholder="Kota" />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="postal-code">Kode Pos</FieldLabel>
                    <Input id="postal-code" placeholder="Kode pos" />
                  </Field>
                </div>
              </FieldGroup>
            </CardContent>
          </Card>
          </div>

          <Card className="h-fit">
          <CardHeader>
            <CardTitle>Ringkasan Pesanan</CardTitle>
            <CardDescription>Tinjau produk sebelum bayar.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex gap-4">
              <img
                src={imageUrl}
                alt={product.name}
                className="size-20 rounded-md object-cover"
              />
              <div className="flex flex-1 flex-col gap-1">
                <div className="font-medium">{product.name}</div>
                <div className="text-sm text-muted-foreground">
                  {product.category}
                </div>
                <div>
                  <Badge variant="outline">
                    {getStatusLabel(product.status)}
                  </Badge>
                </div>
              </div>
            </div>

            <Separator />

            <div className="flex flex-col gap-3 text-sm">
              <SummaryRow label="Subtotal" value={formatCurrency(subtotal)} />
              <SummaryRow label="Pengiriman" value={formatCurrency(shipping)} />
              <SummaryRow label="Pajak" value={formatCurrency(tax)} />
            </div>

            <Separator />

            <SummaryRow label="Total" value={formatCurrency(total)} />

            <Button className="w-full">Buat Pesanan</Button>
          </CardContent>
          </Card>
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

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
