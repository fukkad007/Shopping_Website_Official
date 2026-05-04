import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { label: string; value: string | number }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-sm font-medium text-brand-gray-800">
            {label}
            {props.required && <span className="text-error ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          <select
            className={cn(
              "flex h-11 w-full appearance-none rounded-md border border-brand-border-secondary bg-transparent px-3 py-2 pr-10 text-sm transition-colors focus-visible:outline-none focus-visible:border-brand-black focus-visible:ring-1 focus-visible:ring-brand-black disabled:cursor-not-allowed disabled:opacity-50",
              error && "border-error focus-visible:border-error focus-visible:ring-error",
              className
            )}
            ref={ref}
            {...props}
          >
            <option value="" disabled className="text-brand-gray-400">
              Select an option
            </option>
            {options.map((option) => (
              <option key={option.value} value={option.value} className="text-brand-black">
                {option.label}
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-brand-gray-500">
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
        {error && <p className="text-sm text-error">{error}</p>}
      </div>
    );
  }
);

Select.displayName = "Select";
