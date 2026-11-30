export const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
// base url
export interface IMenu {
    _id: string
  name: string;
  category: string;
  description: string;
  price: number;
  location: string;
  imageUrl: string;
}
export interface ITMenu {
  name: string;
  category: string;
  description: string;
  price: number;
  location: string;
  imageUrl: string;
}

export const getItems = async (): Promise<IMenu[]> => {
  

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

  

  return res.json();
};

export const getItemDetails = async (id:string) => {
const res = await fetch(`${baseUrl}/menu-items/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) {
    return [];
  }
  return res.json();
}