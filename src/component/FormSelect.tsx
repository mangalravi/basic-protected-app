import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

type Option = {
  label: string;
  value: string;
};

type FormSelectProps = {
  label: string;
  options: Option[];
  registration: UseFormRegisterReturn;
  error?: FieldError;
};

const FormSelect = ({
  label,
  options,
  registration,
  error,
}: FormSelectProps) => {
  return (
    <div className="mb-4">
      <label className="mb-1 block font-medium">{label}</label>

      <select
        {...registration}
        className="w-full rounded border px-3 py-2"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="mt-1 text-sm text-red-500">{error.message}</p>
      )}
    </div>
  );
};

export default FormSelect;