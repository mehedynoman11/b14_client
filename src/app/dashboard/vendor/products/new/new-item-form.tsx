"use client";

import { ArrowLeft, ChefHat, Info, Plus } from "lucide-react";
import Link from "next/link";
import { type ChangeEvent, type FormEvent, useState } from "react";
import toast from "react-hot-toast";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import {
  ACCEPTED_IMAGE_TYPES,
  FREE_PLAN_ITEM_LIMIT,
  isMenuCategory,
  MENU_LIMITS,
  type MenuFieldName,
  type PlanUsage,
} from "@/lib/menu";

import MenuItemFields, { type FieldErrors } from "./menu-item-fields";
import MenuItemImageField from "./menu-item-image-field";
import { saveMenuItem } from "./save-menu-item";

type FormValues = {
  name: string;
  category: string;
  description: string;
  price: string;
  location: string;
};

type Props = {
  usage?: PlanUsage | null;
  vendorName: string;
};

const validate = (values: FormValues, image: File | null): FieldErrors => {
  const errors: FieldErrors = {};
  const name = values.name.trim();
  const description = values.description.trim();
  const location = values.location.trim();
  const price = Number(values.price.replace(/,/g, ""));

  if (name.length < MENU_LIMITS.nameMin || name.length > MENU_LIMITS.nameMax) {
    errors.name = `Item name must be between ${MENU_LIMITS.nameMin} and ${MENU_LIMITS.nameMax} characters.`;
  }

  if (!isMenuCategory(values.category)) {
    errors.category = "Choose a valid category.";
  }

  if (
    description.length < MENU_LIMITS.descriptionMin ||
    description.length > MENU_LIMITS.descriptionMax
  ) {
    errors.description = `Description must be between ${MENU_LIMITS.descriptionMin} and ${MENU_LIMITS.descriptionMax} characters.`;
  }

  if (!values.price.trim() || !Number.isFinite(price) || price <= 0) {
    errors.price = "Enter a price greater than zero.";
  } else if (price > MENU_LIMITS.priceMax) {
    errors.price = `Price must be ${MENU_LIMITS.priceMax.toLocaleString()} or less.`;
  }

  if (
    location.length < MENU_LIMITS.locationMin ||
    location.length > MENU_LIMITS.locationMax
  ) {
    errors.location = `Location must be between ${MENU_LIMITS.locationMin} and ${MENU_LIMITS.locationMax} characters.`;
  }

  if (!image) {
    errors.image = "Please upload an image of your item.";
  }

  return errors;
};

export default function NewMenuItemForm({ usage, vendorName }: Props) {
  const [category, setCategory] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [pending, setPending] = useState(false);
  const [createdCount, setCreatedCount] = useState(0);
  const [errors, setErrors] = useState<FieldErrors>({});

  const used = (usage?.used ?? 0) + createdCount;
  const limit = usage?.limit ?? null;
  const limitReached = limit !== null && used >= limit;

  const clearError = (field: MenuFieldName) => {
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.currentTarget.files?.[0] ?? null;
    if (!next) {
      setFile(null);
      return;
    }

    if (!(ACCEPTED_IMAGE_TYPES as readonly string[]).includes(next.type)) {
      event.currentTarget.value = "";
      setFile(null);
      setErrors((current) => ({
        ...current,
        image: "Use a JPG, PNG or WebP image.",
      }));
      toast.error("Use a JPG, PNG or WebP image.");
      return;
    }

    if (next.size > MENU_LIMITS.imageMaxBytes) {
      event.currentTarget.value = "";
      setFile(null);
      setErrors((current) => ({
        ...current,
        image: "Image must be 5 MB or smaller.",
      }));
      toast.error("Image must be 5 MB or smaller.");
      return;
    }

    setFile(next);
    clearError("image");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending || limitReached) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(data.entries());
    const readText = (key: keyof FormValues) => {
      const value = values[key];
      return typeof value === "string" ? value : "";
    };

    const formValues: FormValues = {
      name: readText("name"),
      category: readText("category"),
      description: readText("description"),
      price: readText("price"),
      location: readText("location"),
    };
    const imageValue = values.image;
    const image =
      imageValue instanceof File && imageValue.size > 0 ? imageValue : null;

    const nextErrors = validate(formValues, image);
    setErrors(nextErrors);
    if (
      Object.keys(nextErrors).length > 0 ||
      !image ||
      !isMenuCategory(formValues.category)
    ) {
      toast.error("Please fix the highlighted fields and try again.");
      return;
    }

    setPending(true);
    try {
      const result = await saveMenuItem({
        name: formValues.name.trim(),
        category: formValues.category,
        description: formValues.description.trim(),
        price: Number(formValues.price.replace(/,/g, "")),
        location: formValues.location.trim(),
        image,
      });

      if (!result.ok) {
        setErrors(result.fieldErrors ?? {});
        toast.error(result.message);
        return;
      }

     
      setCategory("");
      setFile(null);
      setErrors({});
      setCreatedCount((count) => count + 1);
      toast.success(
        result.message ?? `${result.itemName} submitted for review.`,
      );
    } catch {
      toast.error("Couldn't submit the item. Please try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {usage && (
        <p className="text-sm text-muted-foreground">
          {usage.plan === "premium"
            ? "Premium plan · Unlimited menu items"
            : `${used} of ${limit ?? FREE_PLAN_ITEM_LIMIT} menu items used`}
        </p>
      )}

      {limitReached && (
        <Alert variant="destructive">
          <AlertTitle>Menu item limit reached</AlertTitle>
          <AlertDescription>
            Free vendors can have up to {FREE_PLAN_ITEM_LIMIT} pending or active
            items.
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ChefHat className="size-5 text-orange-600" />
            Item details
          </CardTitle>
          <CardDescription>
            New items are reviewed by an admin before they go live.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <MenuItemImageField
              file={file}
              error={errors.image}
              onChange={handleImageChange}
              onRemove={() => {
                setFile(null);
                clearError("image");
              }}
            />

            <MenuItemFields
              category={category}
              errors={errors}
              onCategoryChange={(value) => {
                setCategory(value);
                clearError("category");
              }}
              onFieldChange={clearError}
            />

            <div className="flex flex-col-reverse gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Info className="size-3.5" />
                {vendorName
                  ? `Submitted as ${vendorName}`
                  : "Submitted as your store"}{" "}
                · pending approval
              </p>
              <div className="flex flex-col-reverse gap-2 sm:flex-row">
                <Button
                  type="button"
                  variant="ghost"
                  nativeButton={false}
                  render={<Link href="/dashboard/vendor" />}
                >
                  <ArrowLeft />
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={pending || limitReached}
                  className="bg-orange-600 text-white hover:bg-orange-600/90"
                >
                  {pending ? <Spinner /> : <Plus />}
                  {pending ? "Submitting…" : "Submit for approval"}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
