export interface IMenu {
  name: string;
  category: string;
  description: string;
  price: number;
  location: string;
  imageUrl: string;
}

export const getItems = async (): Promise<IMenu[]> => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  if (!baseUrl) {
    return [];
  }

  const res = await fetch(`${baseUrl}/menu-items`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    return [];
  }

  return res.json();
};
