import * as React from "react"
import { cn } from "@/lib/utils"

export type ContainerProps = React.HTMLAttributes<HTMLDivElement>

export function Container({ className, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1440px] px-6 sm:px-8 md:px-12 lg:px-16",
        className
      )}
      {...props}
    />
  )
}
