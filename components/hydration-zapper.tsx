"use client";

import { useEffect } from "react";

export function HydrationZapper() {
  useEffect(() => {
    // This safely suppresses the Next.js hydration error overlay in Development
    // that is caused by browser extensions like Norton Safe Web (bis_skin_checked)
    if (typeof window !== "undefined") {
      const originalError = console.error;
      console.error = (...args: any[]) => {
        const msg = typeof args[0] === 'string' ? args[0] : "";
        if (
          msg.includes("bis_skin_checked") ||
          msg.includes("A tree hydrated but some attributes of the server rendered HTML didn't match") ||
          msg.includes("Hydration failed")
        ) {
          // Ignore extension-caused hydration mismatch errors
          return;
        }
        originalError.apply(console, args);
      };
    }
  }, []);

  return null;
}
