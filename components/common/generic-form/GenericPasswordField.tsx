
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { EyeIcon, EyeOffIcon } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

type GenericInputFieldProps<T extends FieldValues> = {
  placeholder: string
  name: FieldPath<T>
  control: Control<T>
  label: string
  required?: boolean
  className?: string
}

const GenericPasswordField = <T extends FieldValues>({
  name,
  control,
  placeholder,
  className,
  label,
  required = false,
}: GenericInputFieldProps<T>) => {
  const [showPassword, setShowPassword] = useState(false)
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error, invalid } }) => (
        <div>
          <Label
            htmlFor={name}
            className={cn(invalid ? "text-destructive" : "")}
          >
            {label}{" "}
            {required && <small className='text-destructive text-sm'>*</small>}
          </Label>
          <div className='relative'>
            <Input
              {...field}
              className={className}
              type={showPassword ? "text" : "password"}
              placeholder={placeholder}
              error={invalid}
            />
            <Button
              variant='ghost'
              type='button'
              className='absolute right-0 top-0 px-3 text-gray-400 hover:bg-transparent hover:text-gray-600'
              onClick={() => setShowPassword((v) => !v)}
              tabIndex={-1}
            >
              {showPassword ? (
                <EyeOffIcon className='h-4 w-4' />
              ) : (
                <EyeIcon className='h-4 w-4' />
              )}
            </Button>
          </div>
          <span className='text-red-500 text-sm'>{error?.message}</span>
        </div>
      )}
    />
  )
}

export default GenericPasswordField
