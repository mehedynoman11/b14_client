import type { MenuCategory, MenuFieldName } from "@/lib/menu";

export type SaveMenuItemInput = {
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  location: string;
  /** The raw file the vendor picked. Send it as multipart/form-data. */
  imageUrl: string;
};

export type SaveMenuItemResult =
  | { ok: true; itemName: string; message?: string }
  | {
    ok: false;
    message: string;
    /** Optional per-field messages, e.g. from your API's validation. */
    fieldErrors?: Partial<Record<MenuFieldName, string>>;
  };

/**
 * TODO: connect this adapter to the backend save endpoint.
 *
 * This is the only function the form calls to persist an item. The backend
 * must independently authenticate the vendor, validate the fields and image,
 * enforce plan limits, and save the item with pending status.
 *
 * Example (multipart/form-data to a route handler):
 *
 *   const body = new FormData();
 *   body.append("name", input.name);
 *   body.append("category", input.category);
 *   body.append("description", input.description);
 *   body.append("price", String(input.price));
 *   body.append("location", input.location);
 *   body.append("image", input.image);
 *
 *   const response = await fetch("/api/menu-items", {
 *     method: "POST",
 *     body,
 *   });
 *
 *   if (!response.ok) {
 *     const error = await response.json().catch(() => null);
 *     return {
 *       ok: false,
 *       message: error?.message ?? "Couldn't save your item.",
 *       fieldErrors: error?.fieldErrors,
 *     };
 *   }
 *
 *   const saved = await response.json();
 *   return { ok: true, itemName: saved.name ?? input.name };
 *
 * Return `{ ok: true, itemName }` to reset the form and show a success
 * notification; return `{ ok: false, message, fieldErrors }` to show errors.
 */
export async function saveMenuItem(input: SaveMenuItemInput): Promise<SaveMenuItemResult> {
  // const body = new FormData()
  // body.append("name", input.name)
  // body.append("category", input.category)
  // body.append("description", input.description)
  // body.append("price", String(input.price))
  // body.append("location", input.location)
  // body.append("image", input.image)

  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/menu-items`, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json'
    },
    body:JSON.stringify(input)
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    return {
      ok: false,
      message: error?.message ?? "Couldn't save your item.",
      fieldErrors: error?.fieldErrors,
    };
  }

  const saved = await response.json();
  console.log("after submit", saved)
  return { ok: true, itemName: saved.name ?? input.name };

}
