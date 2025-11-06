import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

type GenericInputFieldProps<T extends FieldValues> = {
  name: FieldPath<T>;
  control: Control<T>;
  label?: string;
  className?: string;
};

const GenericSwitchField = <T extends FieldValues>({
  name,
  control,
  className,
  label,
}: GenericInputFieldProps<T>) => {
  return (
    <div>
      <Controller
        name={name}
        control={control}
        render={({
          field: { value, onChange },
          fieldState: { error, invalid },
        }) => (
          <>
            <Label
              htmlFor={name}
              className={cn(invalid ? "text-destructive" : "")}
            >
              {label || ""}
            </Label>
            <Switch
              checked={value}
              onCheckedChange={onChange}
              className={className}
              aria-invalid={invalid ? "true" : "false"}
            />
            <span className="text-red-500 text-sm">{error?.message}</span>
          </>
        )}
      />
    </div>
  );
};

export default GenericSwitchField;
