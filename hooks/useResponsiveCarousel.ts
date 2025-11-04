"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

interface UseResponsiveCarouselOptions {
  autoplayDelay?: number;
  desktopBreakpoint?: number;
}

export function useResponsiveCarousel({
  autoplayDelay = 3000,
  desktopBreakpoint = 1024,
}: UseResponsiveCarouselOptions = {}) {
  const [isDesktop, setIsDesktop] = useState(false);
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: autoplayDelay, stopOnInteraction: false })]
  );

  useEffect(() => {
    const media = window.matchMedia(`(min-width: ${desktopBreakpoint}px)`);
    const listener = () => setIsDesktop(media.matches);
    setIsDesktop(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [desktopBreakpoint]);

  return { emblaRef, isDesktop };
}
