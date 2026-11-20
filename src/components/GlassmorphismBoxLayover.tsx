"use client";
import { ReactNode } from "react";
import { cn } from "@/utils/cn";

export const GlassmorphismBoxLayover = ({
  children,
  title,
  setexpanded,
  className,
  style = {},
  containerClassName = ''
}: {
  children: ReactNode;
  title?: ReactNode;
  expanded?: boolean;
  setexpanded?: (v: boolean) => void;
  className?: string;
  containerClassName?: string
  style?: Record<string,string>;
}) => {
  return (
    <div className={cn("overflow-hidden w-full md:rounded-xl h-full flex flex-col transition-all left-0 backdrop-blur-sm", containerClassName)}>
      {/* TOP PART */}
      {title && (
        <div className="!w-full flex justify-between items-center !px-6 !py-3 shadow shadow-zinc-500 backdrop-blur-lg !bg-zinc-700/60 dark:!bg-zinc-400/40">
          <div className="!text-xl !font-semibold flex flex-col md:flex-row md:items-center md:gap-1 gap-2">
            {title}
          </div>
          <div
            onClick={() => setexpanded && setexpanded(false)}
            className="hover:bg-zinc-600/60 hover:text-white flex items-center justify-center cursor-pointer rounded-full !size-10 !p-4 transition-all text-white text-lg"
          >
            &#x2718;
          </div>
        </div>
      )}
      {/* ITEMS */}
      <div
        className={cn("bg-card/50 dark:bg-secondary/40 flex md:grid grid-cols-3 flex-wrap gap-3 p-8 !justify-start", className)}
        style={style}
      >
        {children}
      </div>
    </div>
  );
};
