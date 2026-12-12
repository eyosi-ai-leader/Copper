"use client";
import { useEffect, useState } from "react";
import { getOpenStatus } from "@/lib/hours";

export function useOpenNow() {
  const [status, setStatus] = useState(null); // null until mounted, avoids hydration mismatch

  useEffect(() => {
    const update = () => setStatus(getOpenStatus());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  return status;
}