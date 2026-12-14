import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";

export interface LightboxEntry {
  id: number;
  title: string;
  category: string;
  image: string;
  detail: string;
}

interface EventLightboxProps {
  items: LightboxEntry[];
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

const EventLightbox = ({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
}: EventLightboxProps) => {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  const [zoom, setZoom] = useState(1);
  const [dragY, setDragY] = useState(0);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchBaseZoomRef = useRef<number>(1);
  const lastTapRef = useRef<number>(0);

  // Save trigger element & manage focus trap
  useEffect(() => {
    if (isOpen) {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      setZoom(1);
      setDragY(0);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => closeBtnRef.current?.focus());

      return () => {
        document.body.style.overflow = prevOverflow;
        returnFocusRef.current?.focus();
      };
    }
  }, [isOpen]);

  // Reset zoom when switching image
  useEffect(() => {
    setZoom(1);
    setDragY(0);
  }, [activeIndex]);

  const goPrev = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % items.length);
  };

  // Keyboard navigation + Esc + Tab trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  const getTouchDist = (touches: React.TouchList) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      pinchStartDistRef.current = getTouchDist(e.touches);
      pinchBaseZoomRef.current = zoom;
      touchStartRef.current = null;
      return;
    }

    if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        setZoom((z) => (z > 1 ? 1 : 2));
        lastTapRef.current = 0;
        return;
      }
      lastTapRef.current = now;
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        time: now,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartDistRef.current) {
      const dist = getTouchDist(e.touches);
      const nextZoom = Math.min(2.6, Math.max(1, pinchBaseZoomRef.current * (dist / pinchStartDistRef.current)));
      setZoom(nextZoom);
      return;
    }

    if (e.touches.length === 1 && touchStartRef.current && zoom === 1) {
      const dy = e.touches[0].clientY - touchStartRef.current.y;
      const dx = e.touches[0].clientX - touchStartRef.current.x;
      if (dy > 0 && Math.abs(dy) > Math.abs(dx)) {
        setDragY(dy * 0.65);
      }
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (pinchStartDistRef.current) {
      pinchStartDistRef.current = null;
      return;
    }

    if (!touchStartRef.current || zoom > 1) {
      setDragY(0);
      touchStartRef.current = null;
      return;
    }

    const endTouch = e.changedTouches[0];
    const dx = endTouch.clientX - touchStartRef.current.x;
    const dy = endTouch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (dy > 90 && Math.abs(dy) > Math.abs(dx)) {
      onClose();
      return;
    }
    setDragY(0);

    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] bg-teal-950/95 backdrop-blur-md"
          onClick={onClose}
        >
          <div
            ref={dialogRef}
            className="w-full h-full flex flex-col justify-between p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${current.title} image preview`}
          >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-3 z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="px-3.5 py-1.5 rounded-full bg-teal-900 border border-teal-800 text-sm font-medium text-primary-foreground tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
                aria-label={zoom > 1 ? "Reset zoom" : "Zoom in"}
                className="min-w-[44px] min-h-[44px] rounded-full bg-teal-900 border border-teal-800 text-primary-foreground hover:bg-teal-800 flex items-center justify-center transition-colors"
              >
                {zoom > 1 ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="min-w-[44px] min-h-[44px] rounded-full bg-teal-900 border border-teal-800 text-primary-foreground hover:bg-teal-800 flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Image Viewport */}
          <div
            className="relative flex-1 flex items-center justify-center my-3 overflow-hidden touch-none"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="hidden sm:flex absolute left-2 z-20 min-w-[44px] min-h-[44px] rounded-full bg-teal-900/90 border border-teal-800 text-primary-foreground hover:bg-teal-800 items-center justify-center transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
            )}

            <div
              className="max-w-4xl max-h-[65svh] w-full h-full flex items-center justify-center transition-transform duration-150"
              style={{
                transform: `translate3d(0, ${dragY}px, 0) scale(${zoom})`,
              }}
            >
              <img
                src={current.image}
                alt={current.title}
                onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
                className="max-w-full max-h-[65svh] w-auto h-auto rounded-2xl object-contain select-none"
              />
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="hidden sm:flex absolute right-2 z-20 min-w-[44px] min-h-[44px] rounded-full bg-teal-900/90 border border-teal-800 text-primary-foreground hover:bg-teal-800 items-center justify-center transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>

          {/* Solid Caption Bar (Dark for photo viewing) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full mx-auto bg-teal-900 border border-teal-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-teal-300 mb-1">
                {current.category}
              </span>
              <h3 className="font-display text-xl font-semibold text-primary-foreground">
                {current.title}
              </h3>
              <p className="text-sm sm:text-base text-teal-100 mt-0.5">
                {current.detail}
              </p>
            </div>

            {items.length > 1 && (
              <div className="flex sm:hidden items-center gap-2 self-end">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="min-w-[44px] min-h-[44px] rounded-xl bg-teal-800 border border-teal-700 text-primary-foreground flex items-center justify-center"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="min-w-[44px] min-h-[44px] rounded-xl bg-teal-800 border border-teal-700 text-primary-foreground flex items-center justify-center"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EventLightbox;
