import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const baseInput =
  "w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-800 shadow-sm outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500";

export function InputField({ label, id, className, ...props }: InputFieldProps) {
  const inputId = id ?? props.name;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-sm font-semibold text-neutral-700"
      >
        {label}
      </label>
      <input id={inputId} className={`${baseInput} ${className ?? ""}`} {...props} />
    </div>
  );
}

interface TextareaFieldProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function TextareaField({
  label,
  id,
  className,
  ...props
}: TextareaFieldProps) {
  const inputId = id ?? props.name;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-sm font-semibold text-neutral-700"
      >
        {label}
      </label>
      <textarea
        id={inputId}
        className={`${baseInput} resize-none ${className ?? ""}`}
        {...props}
      />
    </div>
  );
}
