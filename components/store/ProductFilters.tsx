"use client";

import * as React from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  genderCategories, 
  fitTypes, 
  collarTypes, 
  sortOptions 
} from "@/config/categories";

export function ProductFilters({ className }: { className?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentGender = searchParams.get("gender") || "all";
  const currentFit = searchParams.get("fit") || "all";
  const currentCollar = searchParams.get("collar") || "all";
  const currentSort = searchParams.get("sort") || "newest";

  const createQueryString = React.useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === "all") {
        params.delete(name);
      } else {
        params.set(name, value);
      }
      return params.toString();
    },
    [searchParams]
  );

  const handleFilterChange = (key: string, value: string) => {
    router.push(`${pathname}?${createQueryString(key, value)}`);
  };

  const clearFilters = () => {
    router.push(pathname);
  };

  const activeFilterCount = Array.from(searchParams.keys()).filter(k => ['gender', 'fit', 'collar', 'sort'].includes(k)).length;

  return (
    <div className={cn("flex flex-col gap-8", className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-brand-black">Filters</h2>
        {activeFilterCount > 0 && (
          <button 
            onClick={clearFilters}
            className="text-xs text-brand-gray-500 underline"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Sort */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-brand-black">Sort By</h3>
        <select
          value={currentSort}
          onChange={(e) => handleFilterChange("sort", e.target.value)}
          className="h-10 w-full rounded-md border border-brand-border-secondary bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-black"
        >
          {sortOptions.map((opt) => (
            <option key={opt.slug} value={opt.slug}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Gender */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-brand-black">Category</h3>
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={currentGender === "all"}
              onChange={() => handleFilterChange("gender", "all")}
              className="accent-brand-black"
            />
            <span className="text-sm text-brand-gray-600">All</span>
          </label>
          {genderCategories.map((g) => (
            <label key={g.slug} className="flex items-center gap-2">
              <input
                type="radio"
                checked={currentGender === g.slug}
                onChange={() => handleFilterChange("gender", g.slug)}
                className="accent-brand-black"
              />
              <span className="text-sm text-brand-gray-600">{g.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Fit Type */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-brand-black">Fit Type</h3>
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={currentFit === "all"}
              onChange={() => handleFilterChange("fit", "all")}
              className="accent-brand-black"
            />
            <span className="text-sm text-brand-gray-600">All</span>
          </label>
          {fitTypes.map((f) => (
            <label key={f.slug} className="flex items-center gap-2">
              <input
                type="radio"
                checked={currentFit === f.slug}
                onChange={() => handleFilterChange("fit", f.slug)}
                className="accent-brand-black"
              />
              <span className="text-sm text-brand-gray-600">{f.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Collar Type */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-brand-black">Collar Type</h3>
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={currentCollar === "all"}
              onChange={() => handleFilterChange("collar", "all")}
              className="accent-brand-black"
            />
            <span className="text-sm text-brand-gray-600">All</span>
          </label>
          {collarTypes.map((c) => (
            <label key={c.slug} className="flex items-center gap-2">
              <input
                type="radio"
                checked={currentCollar === c.slug}
                onChange={() => handleFilterChange("collar", c.slug)}
                className="accent-brand-black"
              />
              <span className="text-sm text-brand-gray-600">{c.label}</span>
            </label>
          ))}
        </div>
      </div>

    </div>
  );
}
