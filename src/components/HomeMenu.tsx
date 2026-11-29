import { getItems } from '@/lib/menu/type';
import React from 'react';
import MenuCard from './MenuCard';

const HomeMenu = async () => {
    const apiItems = await getItems();

    return (
      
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
                </div>
                  {apiItems.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-orange-200 bg-white py-16 text-center">
            <p className="font-semibold">No menu items available right now.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Please check back soon.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {apiItems.slice(0,6).map((item, index) => (
             <MenuCard
              item={item}
                key={`${item.name}-${index}`}
             />
            ))}
          </div>
        )}

            </section>
    );
};

export default HomeMenu;