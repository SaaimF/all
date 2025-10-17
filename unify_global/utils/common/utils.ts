import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * cn utility -> combines classNames safely
 */
export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs))
}
