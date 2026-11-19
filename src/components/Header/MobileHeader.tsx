"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, FolderGit2, Lightbulb } from "lucide-react";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";

export const MobileHeader = () => {
  // usePathname is known on the server too, so the active tab matches after hydration
  const pathname = usePathname() ?? "/";
  const { t } = useTranslation();

  const navItems = [
    {
      label: t.pages.home,
      href: "/",
      icon: LayoutDashboard,
      match: (p: string) => p === "/",
    },
    {
      label: t.pages.projects,
      href: "/projects",
      icon: FolderGit2,
      match: (p: string) => p.startsWith("/project"),
    },
    {
      label: t.pages.qa,
      href: "/question-answer",
      icon: Lightbulb,
      match: (p: string) => p.startsWith("/question-answer"),
    },
  ];

  return (
    <motion.div
      initial={{ y: -56, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 30, delay: 0.1 }}
      className="md:hidden w-full flex items-center px-3 h-14 bg-background/85 backdrop-blur-xl backdrop-saturate-150 border-b border-border"
    >
      {/* Home / Projects / Q&A: equal thirds of the bar */}
      <div className="grid grid-cols-3 gap-1 w-full">
        {/* Nav items: solid ink pill when active */}
        {navItems.map(({ label, href, icon: Icon, match }) => {
          const isActive = match(pathname);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center justify-center gap-1.5 h-9 px-3 rounded-full font-poppins text-xs font-medium transition-colors duration-200",
                isActive
                  ? "bg-pink-500 text-white font-semibold"
                  : "text-muted-foreground active:text-foreground active:bg-muted",
              )}
            >
              <Icon size={13} strokeWidth={isActive ? 2.5 : 1.8} className="shrink-0" />
              {label}
            </Link>
          );
        })}

      </div>
    </motion.div>
  );
};
