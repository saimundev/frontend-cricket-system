import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type GenericInputFieldProps<T extends FieldValues> = {
  type?: string;
  placeholder: string;
  name: FieldPath<T>;
  control: Control<T>;
  label: string;
  className?: string;
  required?: boolean;
};

const GenericTextAreaField = <T extends FieldValues>({
  name,
  control,
  type,
  placeholder,
  className,
  label,
  required = false,
}: GenericInputFieldProps<T>) => {
  return (
    <div>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error, invalid } }) => (
          <>
            <Label
              htmlFor={name}
              className={cn(invalid ? "text-destructive" : "")}
            >
              {label}{" "}
              {required && (
                <small className="text-destructive text-sm">*</small>
              )}
            </Label>
            <Textarea
              {...field}
              className={className}
              placeholder={placeholder}
              error={invalid}
            />
            <span className="text-red-500 text-sm">{error?.message}</span>
          </>
        )}
      />
    </div>
  );
};

export default GenericTextAreaField;
