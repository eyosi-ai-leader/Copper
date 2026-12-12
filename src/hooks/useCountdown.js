"use client";
import { useEffect, useState } from "react";

// `compute` should be a stable function (an imported one is fine).
export function useCountdown(compute) {
  const [value, setValue] = useState(null); // null until mounted, avoids hydration mismatch

  useEffect(() => {
    const update = () => setValue(compute());
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [compute]);

  return value;
}