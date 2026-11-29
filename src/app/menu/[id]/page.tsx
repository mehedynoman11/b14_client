import { ArrowLeft, MapPin, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getItemDetails, type IMenu } from "@/lib/menu/type";

const CURRENCY = "$"; // change to your currency symbol

const ItemDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const item: IMenu = await getItemDetails(id);

  if (!item) notFound();

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      {/* Back link */}
      <Button
        variant="ghost"
        size="sm"
        nativeButton={false}
        render={<Link href="/menu" />}
      >
        <ArrowLeft />
        Back to menu
      </Button>

      <Card className="overflow-hidden py-0">
        <CardContent className="grid gap-0 p-0 md:grid-cols-2">
          {/* Image */}
          <div className="aspect-square bg-muted md:aspect-auto md:min-h-[420px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imageUrl}
              alt={item.name}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between gap-6 p-6 md:p-8">
            <div className="space-y-4">
              <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
                {item.category}
              </Badge>

              <h1 className="text-3xl font-bold tracking-tight">{item.name}</h1>

              <p className="text-3xl font-semibold text-orange-600">
                {CURRENCY}
                {item.price.toLocaleString()}
              </p>

              <Separator />

              <div className="space-y-2">
                <h2 className="text-sm font-medium text-muted-foreground">
                  Description
                </h2>
                <p className="leading-relaxed">{item.description}</p>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4 text-orange-600" />
                {item.location}
              </div>
            </div>

            <Button
              size="lg"
              className="w-full bg-orange-600 text-white hover:bg-orange-600/90"
            >
              <ShoppingBag />
              Order now
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
};

export default ItemDetailsPage;