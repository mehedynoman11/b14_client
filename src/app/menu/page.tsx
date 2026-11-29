import { Clock3, MapPin, ShoppingBag, Star } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import heroPizza from "@/assets/pizza-hero.jpg";
import storyPizza from "@/assets/pizza-story.jpg";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getItems, type IMenu } from "@/lib/menu/type";
import MenuCard from "@/components/MenuCard";

export const metadata: Metadata = {
  title: "Menu · PizzaHub",
  description: "Explore freshly baked pizzas and customer favorites.",
};

const categories = ["All", "Classic", "Specialty", "Vegetarian", "Sides"];

const fallbackItems: IMenu[] = [
  {
    _id: "fallback-firehouse-pepperoni",
    name: "Firehouse Pepperoni",
    category: "Classic",
    description:
      "Tomato sauce, mozzarella, pepperoni cups and a drizzle of hot honey.",
    price: 18,
    location: "PizzaHub Downtown",
    imageUrl: heroPizza.src,
  },
  {
    _id: "fallback-garden-harvest",
    name: "Garden Harvest",
    category: "Vegetarian",
    description:
      "Roasted peppers, mushrooms, olives, fresh basil and creamy mozzarella.",
    price: 16,
    location: "PizzaHub Midtown",
    imageUrl: storyPizza.src,
  },
  {
    _id: "fallback-truffle-mushroom",
    name: "Truffle Mushroom",
    category: "Specialty",
    description:
      "Garlic cream sauce, wild mushrooms, parmesan and fragrant truffle.",
    price: 21,
    location: "PizzaHub Downtown",
    imageUrl: heroPizza.src,
  },
  {
    _id: "fallback-margherita-classica",
    name: "Margherita Classica",
    category: "Classic",
    description:
      "Slow-simmered tomato, fresh mozzarella, basil and extra virgin olive oil.",
    price: 15,
    location: "PizzaHub Riverside",
    imageUrl: storyPizza.src,
  },
  {
    _id: "fallback-smoky-bbq-chicken",
    name: "Smoky BBQ Chicken",
    category: "Specialty",
    description:
      "Smoked chicken, red onion, mozzarella, parsley and tangy BBQ sauce.",
    price: 19,
    location: "PizzaHub Midtown",
    imageUrl: heroPizza.src,
  },
  {
    _id: "fallback-golden-garlic-knots",
    name: "Golden Garlic Knots",
    category: "Sides",
    description:
      "Six oven-baked knots finished with garlic butter, herbs and parmesan.",
    price: 8,
    location: "PizzaHub Downtown",
    imageUrl: storyPizza.src,
  },
];

export default async function MenuPage() {
  let items: IMenu[] = fallbackItems;

  try {
    const apiItems = await getItems();
    if (Array.isArray(apiItems) && apiItems.length > 0) {
      items = apiItems;
    }
  } catch {
    // Keep the menu usable when the external catalog is unavailable.
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-orange-50/40">
      <section className="relative overflow-hidden border-b border-orange-100 bg-orange-50">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-80 rounded-full bg-orange-200/60 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <Badge
              variant="outline"
              className="border-orange-200 bg-white/80 text-orange-700"
            >
              <Clock3 className="size-3.5 text-orange-500" />
              Fresh from the oven
            </Badge>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Find your perfect <span className="text-red-500">slice</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Hand-stretched dough, bold flavors and the freshest ingredients —
              ready to make your day delicious.
            </p>
          </div>

          <div className="mt-8 flex gap-2 overflow-x-auto pb-1">
            {categories.map((category, index) => (
              <a
                key={category}
                href={index === 0 ? "#menu" : `#${category.toLowerCase()}`}
                className={
                  index === 0
                    ? "shrink-0 rounded-full bg-red-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
                    : "shrink-0 rounded-full border border-orange-200 bg-white px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-orange-300 hover:bg-orange-100"
                }
              >
                {category}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section
        id="menu"
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
      >
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-red-500">
              PizzaHub favorites
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Our menu
            </h2>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">
            {items.length} {items.length === 1 ? "item" : "items"} available
          </p>
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-orange-200 bg-white py-16 text-center">
            <p className="font-semibold">No menu items available right now.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Please check back soon.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
             <MenuCard 
              item={item}
                key={`${item.name}-${index}`}
             />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
