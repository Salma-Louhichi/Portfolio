import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export const Modal = ({
  children,
  onClose,
  className,
}: {
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const init = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open");
    let listenToClose: (e: MouseEvent) => void;
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (onClose) {
      listenToClose = (event: MouseEvent) => {
        if (
          ref.current &&
          !ref.current.contains(event.target as Node) &&
          typeof onClose === "function"
        ) {
          onClose();
        }
      };

      // Defer: the click that opened this modal is still bubbling to <body>; listening
      // right away would treat it as an outside click and close the modal immediately.
      timer = setTimeout(
        () => document.body.addEventListener("click", listenToClose),
        0,
      );
    }

    return () => {
      document.body.style.overflow = init;
      document.body.classList.remove("modal-open");
      clearTimeout(timer);
      if (onClose) document.body.removeEventListener("click", listenToClose);
    };
  }, [onClose]);

  // Create portal target container (optional optimization)
  const modalRoot = document.getElementById("modal-root") || document.body;

  return createPortal(
    <div className="animate-fade-in fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm">
      <div
        className={`basis-11/12 md:basis-1/2 max-h-[80%] md:max-h-max overflow-scroll md:overflow-visible rounded-xl ${
          className ?? ""
        }`}
        ref={ref}
      >
        {children}
      </div>
    </div>,
    modalRoot
  );
};
