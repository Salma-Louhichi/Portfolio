"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

export const RelativeToPageLink = ({
  children,
  action = "back",
  ...props
}: {
  children: ReactNode;
  action?: "back" | "forward";
  [key: string]: any;
}) => {
  const router = useRouter();
  return (
    <Link onClick={() => router[action]()} scroll={false} href={"#"} {...props}>
      {children}
    </Link>
  );
};
