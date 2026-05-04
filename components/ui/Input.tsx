import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, type, label, error, leftIcon, rightIcon, helperText, ...props },
    ref
  ) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-sm font-medium text-brand-gray-800">
            {label}
            {props.required && <span className="text-error ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray-500 pointer-events-none">
              {leftIcon}
            </div>
          )}
          <input
            type={type}
            className={cn(
              "flex h-11 w-full rounded-md border border-brand-border-secondary bg-transparent px-3 py-2 text-sm placeholder:text-brand-gray-400 transition-colors focus-visible:outline-none focus-visible:border-brand-black focus-visible:ring-1 focus-visible:ring-brand-black disabled:cursor-not-allowed disabled:opacity-50",
              leftIcon ? "pl-10" : undefined,
              rightIcon ? "pr-10" : undefined,
              error ? "border-error focus-visible:border-error focus-visible:ring-error" : undefined,
              className
            )}
            ref={ref}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-gray-500">
              {rightIcon}
            </div>
          )}
        </div>
        {error && <p className="text-sm text-error">{error}</p>}
        {helperText && !error && (
          <p className="text-sm text-brand-gray-500">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
