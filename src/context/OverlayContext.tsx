import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

interface OverlayContextValue {
  hasOpenOverlay: boolean;
  setOverlayOpen: (id: string, isOpen: boolean) => void;
}

const OverlayContext = createContext<OverlayContextValue>({
  hasOpenOverlay: false,
  setOverlayOpen: () => {},
});

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const setOverlayOpen = useCallback((id: string, isOpen: boolean) => {
    setOpenIds((prev) => {
      if (isOpen) {
        return prev.includes(id) ? prev : [...prev, id];
      }
      return prev.filter((item) => item !== id);
    });
  }, []);

  const hasOpenOverlay = openIds.length > 0;

  useEffect(() => {
    if (!hasOpenOverlay) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [hasOpenOverlay]);

  const value = useMemo(
    () => ({ hasOpenOverlay, setOverlayOpen }),
    [hasOpenOverlay, setOverlayOpen]
  );

  return <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>;
}

export function useOverlay(id: string, isOpen: boolean) {
  const { setOverlayOpen } = useContext(OverlayContext);

  useEffect(() => {
    setOverlayOpen(id, isOpen);
    return () => {
      setOverlayOpen(id, false);
    };
  }, [id, isOpen, setOverlayOpen]);
}

export function useHasOpenOverlay(): boolean {
  return useContext(OverlayContext).hasOpenOverlay;
}
