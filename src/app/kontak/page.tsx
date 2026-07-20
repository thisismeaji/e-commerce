import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const contactItems = [
  {
    title: "Email",
    description: "support@e-commerce.test",
    icon: MailIcon,
  },
  {
    title: "Telepon",
    description: "+62 812-4400-1001",
    icon: PhoneIcon,
  },
  {
    title: "Alamat",
    description: "Jakarta, Indonesia",
    icon: MapPinIcon,
  },
  {
    title: "Jam Operasional",
    description: "Senin - Jumat, 09.00 - 17.00 WIB",
    icon: ClockIcon,
  },
];

export default function KontakPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex max-w-3xl flex-col gap-3">
          <h1 className="text-3xl font-semibold">Kontak</h1>
          <p className="text-muted-foreground">
            Hubungi kami untuk konsultasi produk, pertanyaan pesanan, atau
            kebutuhan kerja sama toko online.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {contactItems.map((item) => {
              const Icon = item.icon;

              return (
                <Card key={item.title}>
                  <CardHeader className="flex flex-row items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-md border">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{item.title}</CardTitle>
                      <CardDescription>{item.description}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Konsultasi Gratis</CardTitle>
              <CardDescription>
                Isi data singkat di bawah ini, lalu tim kami akan menghubungi
                Anda.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input id="name" name="name" placeholder="Nama Anda" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="nama@email.com"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Nomor Telepon</Label>
                    <Input
                      id="phone"
                      name="phone"
                      placeholder="+62 812 0000 0000"
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="subject">Subjek</Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="Contoh: Konsultasi produk"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="message">Pesan</Label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tuliskan kebutuhan Anda"
                    className="min-h-28 w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
                  />
                </div>

                <Button type="button" className="w-full sm:w-fit">
                  Kirim Pesan
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
