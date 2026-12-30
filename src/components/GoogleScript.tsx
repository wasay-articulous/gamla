"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

// Google's script is big and would keep a phone busy while the page opens. So it is
// loaded at the first touch, scroll or key press, or after five seconds.
export default function GoogleScript({ src }: { src: string }) {
  const [isNeeded, setIsNeeded] = useState(false);

  useEffect(() => {
    const start = () => setIsNeeded(true);
    const signs = ["pointerdown", "scroll", "keydown"];

    const timer = setTimeout(start, 5000);
    signs.forEach((sign) => window.addEventListener(sign, start));
    return () => {
      clearTimeout(timer);
      signs.forEach((sign) => window.removeEventListener(sign, start));
    };
  }, []);

  return isNeeded ? <Script src={src} /> : null;
}
