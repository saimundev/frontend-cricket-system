'use client';

import * as React from 'react';
import { ChevronDownIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Control, Controller, FieldPath, FieldValues } from 'react-hook-form';
import { cn } from '@/lib/utils';

type GenericInputFieldProps<T extends FieldValues> = {
  type?: string;
  name: FieldPath<T>;
  control: Control<T>;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
};

const GenericCalender = <T extends FieldValues>({
  control,
  name,
  label,
}: GenericInputFieldProps<T>) => {
  const [open, setOpen] = React.useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { value, onChange },
        fieldState: { error, invalid },
      }) => (
        <div className="flex flex-col gap-3">
          <Label htmlFor="date" className="px-1">
            {label}
          </Label>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant={invalid ? "destructive" : "outline"}
                id="date"
                className={cn('w-48 justify-between font-normal', {
                    'border-destructive': invalid,
                })}
              >
                {value ? new Date(value).toLocaleDateString() : 'Select date'}
                <ChevronDownIcon />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto overflow-hidden p-0"
              align="start"
            >
              <Calendar
                mode="single"
                selected={value ? new Date(value) : undefined}
                captionLayout="dropdown"
                onSelect={(date) => {
                  if (date) onChange(date?.toISOString());
                  setOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>
          <span
            className={cn('text-sm text-muted-foreground', {
              'text-red-500': invalid,
            })}
          >
            {error ? error.message : ''}
          </span>
        </div>
      )}
    />
  );
};

export default GenericCalender;
