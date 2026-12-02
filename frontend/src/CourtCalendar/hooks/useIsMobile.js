import { useEffect, useState } from "react";

export default function useIsMobile(breakpoint = 760) {
  const [isMobile, setIsMobile] = useState(
    () =>
      typeof window !== "undefined" &&
      window.innerWidth < breakpoint
  );

  useEffect(() => {
    function onResize() {
      setIsMobile(window.innerWidth < breakpoint);
    }

    window.addEventListener("resize", onResize);
    onResize();

    return () =>
      window.removeEventListener("resize", onResize);
  }, [breakpoint]);

  return isMobile;
}