/* eslint-disable @next/next/no-img-element */
import { cn } from "@/utils/cn";

const companyLogos: Record<
  string,
  { src: string; wide?: boolean; imgClassName?: string }
> = {
  // wordmark is white — crop to the bird mascot on the left
  "IP-LABEL": {
    src: "/images/companies/iplabel.png",
    imgClassName: "object-left",
  },
};

/**
 * Small company logo shown before a company name (e.g. FAQ tags).
 * Square logos render as a circle, wide wordmarks as a rounded chip.
 * White backdrop keeps logos legible in dark mode; pass a border color that
 * matches the surrounding element (with a `dark:` variant).
 */
export const CompanyLogo = ({
  name,
  className,
}: {
  name: string;
  className?: string;
}) => {
  const logo = companyLogos[name];
  if (!logo) return null;
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden border bg-white",
        logo.wide ? "h-4 w-10 rounded-md px-1" : "size-4 rounded-full",
        className,
      )}
    >
      <img
        src={logo.src}
        alt=""
        className={cn(
          "max-w-none",
          logo.wide ? "h-full w-full object-contain" : "size-full object-cover",
          logo.imgClassName,
        )}
      />
    </span>
  );
};
