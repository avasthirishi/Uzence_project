import React from "react";

interface InputFieldProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  invalid?: boolean;
  errorMessage?: string;
  clearable?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder = "",
  value = "",
  onChange,
  invalid = false,
  errorMessage = "",
  clearable = false,
}) => {
  const inputId = `input-${label.replace(/\s+/g, "-").toLowerCase()}`;

  const handleClear = () => {
    if (onChange) onChange("");
  };

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={inputId}
          className={`w-full px-3 py-2 border rounded ${
            invalid ? "border-red-500" : "border-gray-300"
          }`}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
        />
        {clearable && value && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear input"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
          >
            ✕
          </button>
        )}
      </div>
      {invalid && errorMessage && (
        <span className="text-sm text-red-600">{errorMessage}</span>
      )}
    </div>
  );
};
