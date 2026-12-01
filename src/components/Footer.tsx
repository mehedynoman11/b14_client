import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/pizza_logo.png";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/signin", label: "Sign in" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t bg-orange-50/60">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image src={logo} alt="" width={28} height={28} />
              <span className="text-lg font-bold text-red-500">PizzaHub</span>
            </Link>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Freshly made favorites, delivered with a little extra love.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-2">
            {footerLinks.map(({ href, label }) => (
              <Button
                key={href}
                variant="ghost"
                nativeButton={false}
                render={<Link href={href} />}
              >
                {label}
              </Button>
            ))}
          </nav>
        </div>

        <Separator className="my-6" />

        <p className="text-center text-xs text-muted-foreground sm:text-left">
          © {new Date().getFullYear()} PizzaHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
