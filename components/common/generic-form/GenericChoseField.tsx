import { ComponentType } from "react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";

type FieldComponentProps<ValueType> = {
  value: ValueType;
  onChange: (value: ValueType) => void;
};
type GenericChoseFieldProps<T extends FieldValues, V> = {
  control: Control<T>;
  name: FieldPath<T>;
  Component: ComponentType<FieldComponentProps<V>>;
};

const GenericChoseField = <T extends FieldValues, V extends string | boolean>({
  control,
  name,
  Component,
}: GenericChoseFieldProps<T, V>) => {
  return (
    <div>
      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange } }) => (
          <>
            <Component value={value} onChange={onChange} />
          </>
        )}
      />
    </div>
  );
};

export default GenericChoseField;
