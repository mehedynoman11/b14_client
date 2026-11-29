import { IMenu } from '@/lib/menu/type';
import { Button } from '@base-ui/react';
import { Badge, MapPin, ShoppingBag, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';


const MenuCard = ({item}:{item: IMenu}) => {
    return (
        <div>
             <article
                id={item.category.toLowerCase()}
                className="group overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-orange-100">
                <Link href={`/menu/${item._id}`}>
                  <Image
                    src={item.imageUrl || "https://i.pinimg.com/736x/3e/96/f2/3e96f2c117a943e94ce61a45df8b1e7b.jpg"}
                    alt={item.name}
                    loading='eager'
                    width={450}
                    height={200}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                 
                  />
                  </Link>
                  <div className="absolute left-4 top-4">
                    <Badge className="bg-white/95 text-foreground shadow-sm backdrop-blur">
                      {item.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 right-4 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold shadow-sm">
                    <Star className="size-3.5 fill-orange-400 text-orange-400" />
                    4.9
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold leading-tight">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-lg font-extrabold text-red-500">
                      ${Number(item.price).toFixed(2)}
                    </span>
                  </div>
                  <p className="mt-2 min-h-10 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t pt-4">
                    <span className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="size-3.5 shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </span>
                    <Button
                      className="h-9 rounded-full bg-red-500 px-3 text-sm text-white hover:bg-red-600"
                    >
                      <ShoppingBag className="size-4" />
                      Add
                    </Button>
                  </div>
                </div>
              </article>
        </div>
    );
};

export default MenuCard;