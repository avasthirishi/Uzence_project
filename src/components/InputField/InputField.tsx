import React, { useState, useId } from "react";
import clsx from "clsx";


export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password";
  clearable?: boolean;
}

const sizeStyles = {
  sm: "px-2 py-1 text-sm",
  md: "px-3 py-2 text-base",
  lg: "px-4 py-3 text-lg",
};

const variantStyles = {
  filled: "bg-gray-100 border border-transparent focus:border-blue-500",
  outlined: "border border-gray-300 focus:border-blue-500",
  ghost: "border-b border-gray-300 focus:border-blue-500 rounded-none",
};

export const InputField: React.FC<InputFieldProps> = ({
  value = "",
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = "outlined",
  size = "md",
  type = "text",
  clearable = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = useId();

  const handleClear = () => {
    const event = {
      target: { value: "" },
    } as React.ChangeEvent<HTMLInputElement>;
    onChange?.(event);
  };

  return (
    <div className="flex flex-col w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1 text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        <input
          id={inputId}
          value={value}
          onChange={onChange}
          type={type === "password" && !showPassword ? "password" : "text"}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={invalid}
          aria-busy={loading}
          className={clsx(
            "w-full rounded-md focus:ring-2 focus:ring-blue-500 transition-all pr-10",
            sizeStyles[size],
            variantStyles[variant],
            invalid && "border-red-500 focus:ring-red-500",
            disabled && "bg-gray-200 cursor-not-allowed opacity-70",
            loading && "animate-pulse"
          )}
        />

        {/* Clear Button */}
        {clearable && value && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear input"
            className="absolute right-2 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}

        {/* Password Toggle */}
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label="Toggle password visibility"
            className={clsx(
              "absolute",
              clearable && value ? "right-8" : "right-2",
              "text-gray-500 hover:text-gray-700"
            )}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}
      </div>

      {/* Helper / Error */}
      {!invalid && helperText && (
        <p className="mt-1 text-xs text-gray-500">{helperText}</p>
      )}
      {invalid && errorMessage && (
        <p className="mt-1 text-xs text-red-500">{errorMessage}</p>
      )}
    </div>
  );
};
