// error : solved by moving the hook as internel code inside the file needed in tagline.tsx
"use client";

import { useLayoutEffect, useState } from "react";

export function useMounted() {
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    setTimeout(() => {
      setMounted(true);
    }, 0);
  }, []);

  return mounted;
}
