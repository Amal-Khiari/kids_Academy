import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/src/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-400 disabled:pointer-events-none disabled:opacity-50 hover-lift active:scale-95",
  {
    variants: {
      variant: {
        default: "bg-peach text-white shadow-peach hover:shadow-peach hover:bg-peach-400 hover:-translate-y-1",
        secondary: "bg-teal text-white shadow-teal hover:shadow-teal hover:bg-teal-400 hover:-translate-y-1",
        warning: "bg-gold text-white shadow-gold hover:shadow-gold hover:bg-gold-400 hover:-translate-y-1",
        outline:
          "border-2 border-peach text-peach bg-transparent hover:bg-peach-50",
        ghost: "hover:bg-peach-50 text-slate-700 hover:text-peach",
        link: "text-peach underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-6 py-2",
        sm: "h-10 px-4 text-xs",
        lg: "h-14 px-8 text-base",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
