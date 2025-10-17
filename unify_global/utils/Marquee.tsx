"use client"

import { ComponentPropsWithoutRef } from "react"
import { cn } from "./common/utils"

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
    className?: string
    reverse?: boolean
    pauseOnHover?: boolean
    children: React.ReactNode
    vertical?: boolean
    horizontal?: boolean   // ✅ add this
    repeat?: number
}



export function Marquee({
    className,
    reverse = false,
    pauseOnHover = false,
    children,
    vertical = false,
    horizontal,
    repeat = 4,
    ...props
}: MarqueeProps) {
    return (
        <div
            {...props}
            className={cn(
                "group flex [gap:var(--gap)] overflow-hidden [--duration:40s] [--gap:3rem] w-full",
                {
                    "flex-row": horizontal || !vertical,
                    "flex-col": vertical,

                },
                className
            )}
        >
            {Array(repeat)
                .fill(0)
                .map((_, i) => (
                    <div
                        key={i}
                        className={cn(
                            "flex shrink-0 items-center gap-[3rem] w-auto", // ✅ FIXED: no justify-around, use equal gap
                            {
                                "animate-marquee flex-row": !vertical,
                                "animate-marquee-vertical flex-col": vertical,
                                "group-hover:[animation-play-state:paused]": pauseOnHover,
                                "[animation-direction:reverse]": reverse,
                            }
                        )}
                    >
                        {children}
                    </div>
                ))}
        </div>
    )
}
