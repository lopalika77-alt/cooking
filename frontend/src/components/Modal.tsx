import { useEffect, useRef, type ReactNode, type RefObject } from "react";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  variant?: "center" | "right";
  className?: string;
}

export function Modal({ title, onClose, children, variant = "center", className = "" }: ModalProps) {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    containerRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  const isRight = variant === "right";

  return (
    <div
      className={`overlay${isRight ? " right" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {isRight ? (
        <aside ref={containerRef as RefObject<HTMLElement>} tabIndex={-1} className={`drawer ${className}`}>
          {children}
        </aside>
      ) : (
        <div ref={containerRef as RefObject<HTMLDivElement>} tabIndex={-1} className={`modal ${className}`} role="document">
          <button className="modal-close" type="button" onClick={onClose} aria-label="Закрыть">
            ✕
          </button>
          {children}
        </div>
      )}
    </div>
  );
}
