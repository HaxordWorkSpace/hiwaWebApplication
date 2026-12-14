import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { RequestStaffProvider, useRequestStaff } from "@/context/RequestStaffContext";

const RequestStaffModal = lazy(() => import("@/components/RequestStaffModal"));
import {
  pageTransitionVariants,
  reducedPageTransitionVariants,
} from "@/lib/motion";

const LayoutShell = () => {
  const location = useLocation();
  const outlet = useOutlet();
  const prefersReduced = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const { isOpen, closeModal, selectedService } = useRequestStaff();
  const [modalLoaded, setModalLoaded] = useState(false);

  useEffect(() => {
    if (isOpen) setModalLoaded(true);
  }, [isOpen]);

  useEffect(() => {
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReduced]);

  const scrollTopImmediate = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  };

  useLayoutEffect(() => {
    scrollTopImmediate();
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar />

      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false} onExitComplete={scrollTopImmediate}>
          <motion.div
            key={location.pathname}
            variants={prefersReduced ? reducedPageTransitionVariants : pageTransitionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <WhatsAppButton />
      {modalLoaded && (
        <Suspense fallback={null}>
          <RequestStaffModal open={isOpen} onClose={closeModal} service={selectedService} />
        </Suspense>
      )}
    </div>
  );
};

const MainLayout = () => (
  <RequestStaffProvider>
    <LayoutShell />
  </RequestStaffProvider>
);

export default MainLayout;
