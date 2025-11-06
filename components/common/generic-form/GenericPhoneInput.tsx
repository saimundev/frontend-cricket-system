import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"
import { cn } from "@/lib/utils"
import PhoneInput, { PhoneInputProps } from "react-phone-input-2"
import "react-phone-input-2/lib/style.css"
import { Label } from "@/components/ui/label"

type GenericPhoneInputProps<T extends FieldValues> = {
  name: FieldPath<T>
  control: Control<T>
  label?: string
  required?: boolean
  helperText?: string
  className?: string
  placeholder?: string
  defaultCountry?: string
  inputClassName?: string
  dropdownClassName?: string
  phoneInputProps?: Partial<PhoneInputProps>
}

const GenericPhoneInput = <T extends FieldValues>({
  name,
  control,
  label,
  required = false,
  helperText,
  className,
  placeholder,
  defaultCountry = "us",
  inputClassName,
  dropdownClassName,
  phoneInputProps,
}: GenericPhoneInputProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({
        field: { value, onChange },
        fieldState: { error, invalid },
      }) => (
        <div className={cn("flex flex-col gap-1", className)}>
          {label && (
            <Label
              htmlFor={name}
              className={cn(invalid ? "text-destructive" : "")}
            >
              {label}
              {required && (
                <small className="text-destructive text-sm">*</small>
              )}
            </Label>
          )}

          <PhoneInput
            country={defaultCountry}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            inputStyle={{
              width: "100%",
              height: "40px",
              borderRadius: "8px",
              border: "1px solid #e7e6e6",
              backgroundColor: "#fafafa",
            }}
            inputClass={cn(
              invalid ? "border-destructive focus-visible:ring-red-500" : "",
              inputClassName
            )}
            dropdownClass={dropdownClassName}
            enableSearch
            disableDropdown={false}
            countryCodeEditable={false}
            {...phoneInputProps}
          />

          <span
            className={cn("text-sm text-muted-foreground", {
              "text-red-500": invalid,
            })}
          >
            {error ? error.message : helperText}
          </span>
        </div>
      )}
    />
  );
};

export default GenericPhoneInput
