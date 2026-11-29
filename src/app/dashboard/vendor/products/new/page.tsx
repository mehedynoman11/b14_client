import { ArrowLeft, Clock3, UtensilsCrossed } from "lucide-react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { auth } from "@/lib/auth";

import NewMenuItemForm from "./new-item-form";

export const metadata: Metadata = {
  title: "Add menu item · PizzaHub",
  description: "Create a new menu item for your PizzaHub store.",
};

export default async function AddMenuItemPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    redirect("/signin");
  }

  const role = (session.user as { role?: string }).role;

  if (role !== "vendor") {
    redirect(role === "admin" ? "/dashboard/admin" : "/dashboard/customer");
  }

  // TODO: load the vendor's plan usage from your backend and pass it below,
  // e.g. <NewMenuItemForm usage={usage} vendorName={...} />.
  // The plan card and free-limit banner stay hidden until `usage` is provided.

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-4">
        <Link
          href="/dashboard/vendor"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          Vendor dashboard
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <UtensilsCrossed className="size-4" />
              Menu
            </div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Add a menu item
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Fill in the details below and upload a photo of your dish. New
              items are saved as{" "}
              <span className="font-medium text-foreground">pending</span> until
              an admin approves them.
            </p>
          </div>

          <Badge variant="outline" className="gap-1.5 bg-background">
            <Clock3 className="text-orange-500" />
            Reviewed before going live
          </Badge>
        </div>
      </div>

      <NewMenuItemForm vendorName={session.user.name ?? ""} />
    </div>
  );
}
