import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

type FormInputProps = {
  label: string;
  type?: string;
  placeholder?: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
};

const FormInput = ({
  label,
  type = "text",
  placeholder,
  registration,
  error,
}: FormInputProps) => {
  return (
    <div className="mb-4">
      <label className="mb-1 block">{label}</label>

      <input
        type={type}
        {...registration}
        className="w-full rounded border p-2"
        placeholder={placeholder}
      />

      {error && (
        <p className="mt-1 text-sm text-red-500">
          {error.message}
        </p>
      )}
    </div>
  );
};

export default FormInput;