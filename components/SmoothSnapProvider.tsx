'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import Snap from 'lenis/snap';

interface SnapContextValue {
  goTo: (index: number) => void;
  next: () => void;
  previous: () => void;
}

const SnapContext = createContext<SnapContextValue>({
  goTo: () => {},
  next: () => {},
  previous: () => {},
});

export const useSectionSnap = () => useContext(SnapContext);

function SnapController({
  selector,
  children,
}: {
  selector: string;
  children: ReactNode;
}) {
  const lenis = useLenis();
  const snapRef = useRef<Snap | null>(null);

  useEffect(() => {
    if (!lenis) return;

    const snap = new Snap(lenis, {
      type: 'lock',
      distanceThreshold: '100%',
      duration: 0.85,
      debounce: 0,
    });
    snapRef.current = snap;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(selector)
    );
    if (elements.length > 0) {
      snap.addElements(elements, { align: 'start' });
    }

    const handleResize = () => snap.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      snap.stop();
      snapRef.current = null;
    };
  }, [lenis, selector]);

  const controls: SnapContextValue = {
    goTo: (index) => snapRef.current?.goTo(index),
    next: () => snapRef.current?.next(),
    previous: () => snapRef.current?.previous(),
  };

  return (
    <SnapContext.Provider value={controls}>{children}</SnapContext.Provider>
  );
}

export function SmoothSnapProvider({
  children,
  selector = '[data-snap-section]',
}: {
  children: ReactNode;
  selector?: string;
}) {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.18,
        smoothWheel: !reduced,
        // Section links are handled by the shared accessible scroll controller.
        anchors: false,
      }}
    >
      <SnapController selector={selector}>{children}</SnapController>
    </ReactLenis>
  );
}
