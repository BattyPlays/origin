import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "border-transparent bg-primary/20 text-primary-foreground backdrop-blur-md border border-primary/30",
    secondary: "border-transparent bg-secondary/20 text-secondary-foreground backdrop-blur-md border border-secondary/30",
    destructive: "border-transparent bg-destructive/20 text-destructive-foreground backdrop-blur-md border border-destructive/30",
    success: "border-transparent bg-green-500/20 text-green-300 backdrop-blur-md border border-green-500/30",
    outline: "text-foreground border-border",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }
