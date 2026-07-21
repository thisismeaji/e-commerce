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
    title: "Phone",
    description: "+62 812-4400-1001",
    icon: PhoneIcon,
  },
  {
    title: "Address",
    description: "Jakarta, Indonesia",
    icon: MapPinIcon,
  },
  {
    title: "Business Hours",
    description: "Monday - Friday, 09:00 - 17:00 WIB",
    icon: ClockIcon,
  },
];

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex flex-1 flex-col">
        <section className="flex items-center pt-[64px] sm:pt-[96px]">
          <div className="mx-auto flex w-full max-w-7xl justify-center">
            <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
              <h1 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
                Kontak Kami
              </h1>
              <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer eu lectus eget lectus laoreet efficitur ac et eros. Quisque sit amet porttitor metus.
              </p>
            </div>
          </div>
        </section>

        <section
          id="contact-form"
          className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="flex max-w-3xl flex-col gap-3">
            <h2 className="text-3xl font-semibold">Get in Touch</h2>
            <p className="text-muted-foreground">
              Contact us for product consultations, order questions, or online
              store partnership needs.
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
                <CardTitle>Free Consultation</CardTitle>
                <CardDescription>
                  Fill in the brief form below and our team will contact you.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" placeholder="Your name" />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="name@example.com"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        placeholder="+62 812 0000 0000"
                      />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="Example: Product consultation"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="message">Message</Label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tell us what you need"
                      className="min-h-28 w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
                    />
                  </div>

                  <Button type="button" className="w-full sm:w-fit">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
