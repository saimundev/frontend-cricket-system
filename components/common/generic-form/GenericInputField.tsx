import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

type GenericInputFieldProps<T extends FieldValues> = {
  type?: string;
  placeholder: string;
  name: FieldPath<T>;
  control: Control<T>;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  helperText?: string;
};

const GenericInputField = <T extends FieldValues>({
  name,
  control,
  type = 'text',
  placeholder,
  className,
  label,
  required = false,
  helperText,
  disabled = false,
}: GenericInputFieldProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error, invalid } }) => (
        <div>
          <Label
            htmlFor={name}
            className={cn(invalid ? 'text-destructive' : '', 'pb-2')}
          >
            {label}
            {required && <small className="text-destructive text-sm">*</small>}
          </Label>
          <Input
            {...field}
            className={className}
            type={type}
            placeholder={placeholder}
            aria-invalid={invalid}
            disabled={disabled}
          />
          <span
            className={cn('text-sm text-muted-foreground', {
              'text-red-500': invalid,
            })}
          >
            {error ? error.message : helperText}
          </span>
        </div>
      )}
    />
  );
};

export default GenericInputField;
