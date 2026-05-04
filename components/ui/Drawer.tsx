"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  side?: "left" | "right" | "bottom";
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg" | "full";
}

export function Drawer({
  isOpen,
  onClose,
  side = "right",
  title,
  children,
  footer,
  size = "md",
}: DrawerProps) {
  // Prevent body scroll when open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizes = {
    sm: "max-w-xs",
    md: "max-w-md",
    lg: "max-w-lg",
    full: "max-w-full",
  };

  const sides = {
    left: "left-0 top-0 bottom-0 border-r animate-slide-in-left",
    right: "right-0 top-0 bottom-0 border-l animate-slide-in-right",
    bottom: "bottom-0 left-0 right-0 border-t transform translate-y-0",
  };

  const widthClass = side === "bottom" ? "" : "w-full " + sizes[size];
  const heightClass = side === "bottom" ? "h-[80vh]" : "";

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer Content */}
      <div
        className={cn(
          "fixed flex flex-col bg-[#111] shadow-2xl border-brand-border-primary",
          sides[side],
          widthClass,
          heightClass
        )}
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-brand-border-primary">
          {title ? (
            <h2 className="text-lg font-semibold">{title}</h2>
          ) : (
            <div />
          )}
          <button
            onClick={onClose}
            className="rounded-full p-2 focus:outline-none focus:ring-2 focus:ring-brand-black text-white"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </button>
        </div>

        {/* Body (scrollable) */}
        <div className="flex-1 overflow-y-auto p-4">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="p-4 border-t border-brand-border-primary bg-brand-gray-50">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
