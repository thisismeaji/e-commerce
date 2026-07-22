"use client";

import { CommandIcon } from "lucide-react";

import { ProgressLink } from "@/components/navigation-progress";
import { buttonVariants } from "@/components/ui/button";

export function CallToAction() {
  return (
    <div className="flex flex-col items-center rounded-xl bg-primary px-4 py-10 text-center text-primary-foreground sm:px-6 sm:py-12">
      <div className="mb-5 flex size-9 items-center justify-center rounded-md bg-primary-foreground text-primary">
        <CommandIcon className="size-5" aria-hidden="true" />
      </div>
      <div className="max-w-2xl space-y-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">
          Lorem ipsum dolor sit amet
        </h1>
        <p className="text-primary-foreground/80">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec
          odio praesent libero sed cursus ante dapibus diam.
        </p>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ProgressLink
          href="/produk"
          className={buttonVariants({ variant: "secondary" })}
        >
          Belanja Sekarang
        </ProgressLink>
        <ProgressLink
          href="/kontak"
          className={buttonVariants({
            variant: "outline",
            className:
              "border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
          })}
        >
          Hubungi Kami
        </ProgressLink>
      </div>
    </div>
  );
}
