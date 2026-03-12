"use client";

import { forwardRef } from "react";
import SpinnerLoader from "@/components/loader/SpinnerLoader";
import { cn } from "@/src/lib/utils";
import { BaseButtonProps } from "@/lib/types/ui";

const BaseButton = forwardRef<HTMLButtonElement, BaseButtonProps>(
  ({ value, onClick, disabled, type = "button", isLoading, className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        onClick={onClick}
        disabled={disabled || isLoading}
        className={cn(
          // Base styles for all buttons
          "flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-all",
          "cursor-pointer disabled:cursor-default disabled:opacity-50",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          "whitespace-nowrap select-none",
          className
        )}
        {...props}
      >
        {isLoading ? <SpinnerLoader /> : children || value}
      </button>
    );
  }
);

BaseButton.displayName = "BaseButton";

export default BaseButton;