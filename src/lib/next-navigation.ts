import { useLocation } from "@tanstack/react-router";

/** TanStack Router replacement for next/navigation's usePathname. */
export function usePathname(): string {
  return useLocation().pathname;
}
