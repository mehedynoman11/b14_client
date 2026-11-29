"use client";

import { X } from "lucide-react";
import { type ChangeEvent, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { formatFileSize } from "@/lib/menu";

type Props = {
  file: File | null;
  error?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onRemove: () => void;
};

export default function MenuItemImageField({
  file,
  error,
  onChange,
  onRemove,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const removeFile = () => {
    if (inputRef.current) inputRef.current.value = "";
    onRemove();
  };

  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor="image">Item image</FieldLabel>
      <Input
        ref={inputRef}
        id="image"
        name="image"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        aria-invalid={Boolean(error)}
        onChange={onChange}
      />
      {file && (
        <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
          <span className="min-w-0 truncate">
            {file.name} · {formatFileSize(file.size)}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={removeFile}
            aria-label="Remove selected image"
          >
            <X />
            Remove
          </Button>
        </div>
      )}
      <p className="text-xs text-muted-foreground">
        JPG, PNG or WebP · up to 5 MB
      </p>
      <FieldError>{error}</FieldError>
    </Field>
  );
}
