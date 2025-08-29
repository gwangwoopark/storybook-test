import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { type LucideIcon } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"

const iconVariants = cva(
  "shrink-0",
  {
    variants: {
      size: {
        xs: "size-3",
        sm: "size-4", 
        md: "size-5",
        lg: "size-6",
        xl: "size-8",
        "2xl": "size-10",
      },
      variant: {
        default: "text-current",
        muted: "text-muted-foreground",
        destructive: "text-destructive",
        success: "text-green-600 dark:text-green-400",
        warning: "text-orange-600 dark:text-orange-400",
        primary: "text-primary",
      }
    },
    defaultVariants: {
      size: "sm",
      variant: "default",
    },
  }
)

export interface IconProps 
  extends React.HTMLAttributes<SVGElement>,
    VariantProps<typeof iconVariants> {
  icon: LucideIcon
}

const Icon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ icon: IconComponent, size, variant, className, ...props }, ref) => {
    return (
      <IconComponent
        ref={ref}
        className={cn(iconVariants({ size, variant, className }))}
        {...props}
      />
    )
  }
)
Icon.displayName = "Icon"

export { Icon, iconVariants }