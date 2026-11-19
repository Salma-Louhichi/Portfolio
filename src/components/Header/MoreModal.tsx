import { useEffect, useRef } from "react";
import { Search } from "./Search";
import { isClient } from "@/utils/isClient";
import { useClickAway } from "react-use";

const MoreModal = ({ closeSelf }: { closeSelf: () => void }) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useClickAway(ref, closeSelf);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeSelf();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeSelf]);

  return (
    <div
      ref={ref}
      className="relative flex flex-col w-full max-h-[70vh] md:max-h-[520px] bg-background border border-border rounded-2xl shadow-2xl overflow-hidden"
    >
      {isClient() && <Search onFocus={() => undefined} onBlur={() => undefined} />}
    </div>
  );
};

export default MoreModal;
