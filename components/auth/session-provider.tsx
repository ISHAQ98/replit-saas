// 'use client';

// import type { ReactNode } from 'react';

// export function AuthSessionProvider({ children }: { children: ReactNode }) {
//   return children;
// }
"use client";

import type { ReactNode } from "react";

export function AuthSessionProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
