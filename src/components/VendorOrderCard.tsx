import { CalendarDays, Package, UserRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { VendorOrder } from "@/lib/orderNow";

type VendorOrderCardProps = {
  order: VendorOrder;
};

export default function VendorOrderCard({ order }: VendorOrderCardProps) {
  const statusLabel = order.status.replaceAll("_", " ");

  return (
    <article className="flex flex-col gap-4 rounded-2xl border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-semibold">{order.menuItem.name}</h2>
          <Badge variant="outline" className="capitalize">
            {statusLabel}
          </Badge>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <UserRound className="size-4" />
            {order.customer.name}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Package className="size-4" />
            {order.quantity} {order.quantity === 1 ? "item" : "items"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" />
            {new Date(order.createdAt).toLocaleString()}
          </span>
        </div>
      </div>

      <p className="shrink-0 text-lg font-bold text-orange-600">
        ${order.totalPrice.toFixed(2)}
      </p>
    </article>
  );
}
