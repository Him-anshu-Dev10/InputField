import { useId } from "react";
import type { InputFieldProps } from "./InputField.types";

const sizeMap = {
  sm: "text-sm px-2 py-1",
  md: "text-base px-3 py-2",
  lg: "text-lg px-4 py-3",
};

const variantMap = {
  filled: "bg-gray-100 border border-gray-300 focus:border-blue-500",
  outlined: "bg-white border-2 border-gray-300 focus:border-blue-500",
  ghost: "bg-transparent border-b border-gray-300 focus:border-blue-500",
};

function InputField({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
}: InputFieldProps) {
  const id = useId();
  const inputClass =
    "block w-full rounded transition focus:outline-none text-black " +
    sizeMap[size] +
    " " +
    variantMap[variant] +
    (invalid ? " border-red-500" : "") +
    (disabled ? " opacity-60 cursor-not-allowed" : "");

  return (
    <div className="mb-4 w-full">
      {label && (
        <label className="block mb-1 font-medium" htmlFor={id}>
          {label}
        </label>
      )}
      <input
        id={id}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={invalid}
        className={inputClass}
      />
      {helperText && !invalid && (
        <div className="mt-1 text-xs text-gray-500">{helperText}</div>
      )}
      {invalid && errorMessage && (
        <div className="mt-1 text-xs text-red-500">{errorMessage}</div>
      )}
    </div>
  );
}

export default InputField;
