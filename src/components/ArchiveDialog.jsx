import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";

/**
 * Native <dialog closedby="any"> modal using showModal() with a pointer-bounds
 * fallback for browsers (e.g. Safari) that don't yet support closedBy.
 */
export default function ArchiveDialog({
  open,
  onClose,
  titleId,
  ariaLabel,
  dark = false,
  children,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback for browsers without native closedby="any" light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = "";
    onClose?.();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      aria-label={!titleId ? ariaLabel : undefined}
      onClose={handleClose}
      className="archive-dialog"
    >
      <div
        className={`relative w-[min(92vw,920px)] max-h-[88dvh] overflow-y-auto rounded-2xl border shadow-2xl ${
          dark
            ? "border-white/15 bg-[#171513] text-[#F4EFE6]"
            : "border-ink/15 bg-[#FBF8F3] text-ink"
        }`}
      >
        <form method="dialog" className="sticky top-3 z-20 flex justify-end px-3 pt-3 pointer-events-none">
          <button
            type="submit"
            aria-label="Close modal"
            className={`pointer-events-auto inline-flex size-10 items-center justify-center rounded-full border transition-colors ${
              dark
                ? "border-white/15 bg-[#171513]/90 text-[#F4EFE6] hover:bg-vermilion hover:border-vermilion"
                : "border-ink/15 bg-[#FBF8F3]/95 text-ink hover:bg-ink hover:text-paper"
            }`}
          >
            <X className="size-4" />
          </button>
        </form>
        <div className="-mt-10">{children}</div>
      </div>
    </dialog>
  );
}
