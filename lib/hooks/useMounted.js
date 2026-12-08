"use client";

import { useEffect, useState } from "react";

// true only after the first client render. Use it for browser-only behaviour
// (e.g. Swiper loop mode) so the first client render matches the server HTML.
export default function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
