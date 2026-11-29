import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  CURRENCY_SYMBOL,
  MENU_CATEGORIES,
  MENU_LIMITS,
  type MenuFieldName,
} from "@/lib/menu";

export type FieldErrors = Partial<Record<MenuFieldName, string>>;

type Props = {
  category: string;
  errors: FieldErrors;
  onCategoryChange: (value: string) => void;
  onFieldChange: (field: MenuFieldName) => void;
};

export default function MenuItemFields({
  category,
  errors,
  onCategoryChange,
  onFieldChange,
}: Props) {
  return (
    <FieldGroup>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field data-invalid={Boolean(errors.name)}>
          <FieldLabel htmlFor="name">Item name</FieldLabel>
          <Input
            id="name"
            name="name"
            placeholder="e.g. Chicken Tikka Pizza"
            maxLength={MENU_LIMITS.nameMax}
            autoComplete="off"
            aria-invalid={Boolean(errors.name)}
            onChange={() => onFieldChange("name")}
          />
          <FieldError>{errors.name}</FieldError>
        </Field>

        <Field data-invalid={Boolean(errors.category)}>
          <FieldLabel htmlFor="category">Category</FieldLabel>
          <Select
            name="category"
            value={category || null}
            onValueChange={(value) => onCategoryChange(value ?? "")}
          >
            <SelectTrigger
              id="category"
              className="w-full"
              aria-invalid={Boolean(errors.category)}
            >
              <SelectValue placeholder="Choose a category" />
            </SelectTrigger>
            <SelectContent>
              {MENU_CATEGORIES.map((itemCategory) => (
                <SelectItem key={itemCategory} value={itemCategory}>
                  {itemCategory}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError>{errors.category}</FieldError>
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field data-invalid={Boolean(errors.price)}>
          <FieldLabel htmlFor="price">Price</FieldLabel>
          <InputGroup>
            <InputGroupAddon>{CURRENCY_SYMBOL}</InputGroupAddon>
            <InputGroupInput
              id="price"
              name="price"
              type="number"
              inputMode="decimal"
              min={0}
              max={MENU_LIMITS.priceMax}
              step="0.01"
              placeholder="0.00"
              aria-invalid={Boolean(errors.price)}
              onChange={() => onFieldChange("price")}
            />
          </InputGroup>
          <FieldError>{errors.price}</FieldError>
        </Field>

        <Field data-invalid={Boolean(errors.location)}>
          <FieldLabel htmlFor="location">Location (area / city)</FieldLabel>
          <Input
            id="location"
            name="location"
            placeholder="e.g. Dhanmondi, Dhaka"
            maxLength={MENU_LIMITS.locationMax}
            autoComplete="off"
            aria-invalid={Boolean(errors.location)}
            onChange={() => onFieldChange("location")}
          />
          <FieldError>{errors.location}</FieldError>
        </Field>
      </div>

      <Field data-invalid={Boolean(errors.description)}>
        <FieldLabel htmlFor="description">Description</FieldLabel>
        <Textarea
          id="description"
          name="description"
          rows={4}
          placeholder="Describe the toppings, size and what makes it special."
          maxLength={MENU_LIMITS.descriptionMax}
          aria-invalid={Boolean(errors.description)}
          onChange={() => onFieldChange("description")}
        />
        <FieldError>{errors.description}</FieldError>
      </Field>
    </FieldGroup>
  );
}
