import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import MultiSelect from "react-select";
import { Label } from "@/components/ui/label";

type Item<V extends string> = {
  value: V;
  label: string;
};

type GenericInputFieldProps<T extends FieldValues, V extends string> = {
  control: Control<T>;
  name: FieldPath<T>;
  label?: string;
  type?: string;
  placeholder?: string;
  className?: string;
  items: Item<V>[];
  isMultiple?: boolean;
  required?: boolean;
};
const GenericSelectField = <T extends FieldValues, V extends string>({
  control,
  name,
  label,
  placeholder,
  className,
  items = [],
  isMultiple = false,
  required = false,
}: GenericInputFieldProps<T, V>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { value, onChange },
        fieldState: { error, invalid },
      }) => (
        <div>
          <Label className={cn(invalid ? "text-destructive " : "")}>
            {label || ""}
            {required && <small className="text-destructive text-sm">*</small>}
          </Label>

          {isMultiple ? (
            <MultiSelect
              value={items.filter((o) => value && value?.includes(o.value))}
              onChange={(selected) => onChange(selected.map((s) => s.value))}
              isMulti
              options={items}
              isSearchable
              placeholder={placeholder}
            />
          ) : (
            <Select value={value} onValueChange={onChange}>
              <SelectTrigger
                id="restaurant-type"
                className={cn("w-full", className)}
                aria-invalid={invalid ? "true" : "false"}
              >
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent className="w-full">
                {items?.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <span className="text-red-500 text-sm">{error?.message}</span>
        </div>
      )}
    />
  );
};

export default GenericSelectField;
