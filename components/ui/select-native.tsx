import * as React from "react";
import { cn } from "@/lib/utils";

const SelectNative = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        "flex h-11 w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-secondary focus:outline-none focus:ring-2 focus:ring-primary",
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
);
SelectNative.displayName = "SelectNative";

export { SelectNative };
