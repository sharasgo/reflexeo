import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] outline-none select-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F8FA] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-[#0B132B] text-white hover:bg-[#1D4ED8] shadow-[0_1px_2px_rgba(11,19,43,0.08)]",
        outline:
          "border-slate-300 bg-white text-[#0B132B] hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:bg-blue-50/40",
        secondary:
          "bg-slate-100 text-[#0B132B] hover:bg-slate-200/80",
        ghost:
          "text-slate-700 hover:bg-slate-100 hover:text-[#0B132B]",
        destructive:
          "bg-red-50 text-red-700 hover:bg-red-100 border border-red-200",
        link: "text-[#1D4ED8] underline-offset-4 hover:underline",
        trendy:
          "bg-[#1D4ED8] text-white hover:bg-[#0B132B] shadow-[0_2px_10px_rgba(29,78,216,0.22)] hover:shadow-[0_4px_14px_rgba(11,19,43,0.18)] tracking-wide",
        trendyOutline:
          "bg-white text-[#0B132B] border border-slate-300 hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:bg-blue-50/30 tracking-wide",
      },
      size: {
        default:
          "h-11 gap-2 px-6",
        xs: "h-7 gap-1 rounded px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-9 gap-1.5 rounded-md px-3.5 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2 px-7 text-sm",
        icon: "size-10",
        "icon-xs":
          "size-7 rounded [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-8 rounded-md",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
