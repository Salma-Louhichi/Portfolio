import cx from "classnames";
import { twMerge } from "tailwind-merge";

export function cn(...args: Parameters<typeof cx>) {
  return twMerge(cx(...args));
}
