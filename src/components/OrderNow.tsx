"use client";

import { ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import { createOrder } from "@/lib/orderNow";

type OrderNowProps = {
  itemId: string;
};

export default function OrderNow({ itemId }: OrderNowProps) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOrder = async () => {
    if (!session?.user) {
      router.push("/signin");
      return;
    }

    if (session.user.role !== "customer") {
      toast.error("Only customer accounts can place orders.");
      return;
    }

    setIsSubmitting(true);
    try {
      await createOrder(itemId);
      toast.success("Order placed successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not place your order.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Button
      size="lg"
      className="w-full bg-orange-600 text-white hover:bg-orange-600/90"
      disabled={isPending || isSubmitting}
      onClick={handleOrder}
    >
      <ShoppingBag />
      {isSubmitting ? "Placing order..." : "Order now"}
    </Button>
  );
}
