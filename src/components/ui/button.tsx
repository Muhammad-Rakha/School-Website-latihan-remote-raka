import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-500",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-navy-800 shadow-sm",
        accent:
          "bg-accent text-accent-foreground hover:bg-amber-600 shadow-sm",
        outline:
          "border-2 border-white/70 text-white bg-transparent hover:bg-white/10",
        "outline-navy":
          "border-2 border-navy-900 text-navy-900 bg-transparent hover:bg-navy-900 hover:text-white",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-sky-400 shadow-sm",
        ghost: "hover:bg-muted text-foreground",
        link: "text-navy-900 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2 has-[>svg]:px-5",
        sm: "h-9 px-4 text-xs has-[>svg]:px-3.5",
        lg: "h-13 px-8 text-base has-[>svg]:px-7",
        icon: "size-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };