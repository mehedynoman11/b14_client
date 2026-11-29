import { baseUrl } from "./menu/type";

export interface VendorOrder {
  _id: string;
  menuItem: {
    name: string;
    imageUrl?: string;
  };
  customer: {
    name: string;
  };
  quantity: number;
  totalPrice: number;
  status: string;
  createdAt: string;
}

const getOrdersUrl = () => {
  if (!baseUrl) {
    throw new Error("The orders service is not configured.");
  }

  return `${baseUrl}/orders`;
};

export async function createOrder(menuItemId: string): Promise<void> {
  const response = await fetch(getOrdersUrl(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ menuItemId, quantity: 1 }),
  });

  if (!response.ok) {
    throw new Error(
      response.statusText || `Could not place order (${response.status}).`,
    );
  }
  const data = response.json();
  console.log(data);
  return response.json();
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isVendorOrder = (value: unknown): value is VendorOrder => {
  if (
    !isRecord(value) ||
    !isRecord(value.menuItem) ||
    !isRecord(value.customer)
  ) {
    return false;
  }

  return (
    typeof value._id === "string" &&
    typeof value.menuItem.name === "string" &&
    (value.menuItem.imageUrl === undefined ||
      typeof value.menuItem.imageUrl === "string") &&
    typeof value.customer.name === "string" &&
    typeof value.quantity === "number" &&
    typeof value.totalPrice === "number" &&
    typeof value.status === "string" &&
    typeof value.createdAt === "string"
  );
};

export async function getVendorOrders(): Promise<VendorOrder[]> {
  const response = await fetch(`${getOrdersUrl()}/vendor`, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      response.statusText || `Could not load orders (${response.status}).`,
    );
  }

  const payload: unknown = await response.json();
  const orders = Array.isArray(payload)
    ? payload
    : isRecord(payload) && Array.isArray(payload.orders)
      ? payload.orders
      : null;

  if (!orders || !orders.every(isVendorOrder)) {
    throw new Error("The orders service returned an invalid response.");
  }

  return orders;
}
