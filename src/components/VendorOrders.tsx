"use client";

import { ClipboardList, RotateCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import VendorOrderCard from "@/components/VendorOrderCard";
import { useSession } from "@/lib/auth-client";
import { getVendorOrders, type VendorOrder } from "@/lib/orderNow";

export default function VendorOrders() {
  const { data: session, isPending: isSessionPending } = useSession();
  const [orders, setOrders] = useState<VendorOrder[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadOrders = useCallback(async () => {
    if (session?.user.role !== "vendor") {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      setOrders(await getVendorOrders());
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not load orders.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [session?.user.role]);

  useEffect(() => {
    if (!isSessionPending) {
      void loadOrders();
    }
  }, [isSessionPending, loadOrders]);

  if (isSessionPending || (isLoading && session?.user.role === "vendor")) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-muted-foreground">
        Loading orders...
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-center">
        <p className="font-medium">
          Sign in with a vendor account to view orders.
        </p>
      </div>
    );
  }

  if (session.user.role !== "vendor") {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-center">
        <p className="font-medium">
          This page is available to vendor accounts.
        </p>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-600">
            Vendor dashboard
          </p>
          <h1 className="mt-1 flex items-center gap-2 text-3xl font-bold tracking-tight">
            <ClipboardList className="size-7 text-orange-600" />
            Orders
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Review incoming orders for your menu items.
          </p>
        </div>
        <Button variant="outline" onClick={loadOrders} disabled={isLoading}>
          <RotateCw className="size-4" />
          Refresh
        </Button>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800"
        >
          <p className="font-semibold">Orders couldn’t be loaded.</p>
          <p className="mt-1">{error}</p>
          <Button variant="outline" className="mt-4" onClick={loadOrders}>
            Try again
          </Button>
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
          <ClipboardList className="mx-auto size-10 text-muted-foreground/60" />
          <h2 className="mt-4 font-semibold">No orders yet</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            New orders for your menu items will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <VendorOrderCard key={order._id} order={order} />
          ))}
        </div>
      )}
    </main>
  );
}
