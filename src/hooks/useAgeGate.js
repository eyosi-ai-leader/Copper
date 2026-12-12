"use client";
import { useEffect, useState } from "react";

export function useAgeGate() {
  const [open, setOpen] = useState(true); // closed after the check, so the page is never exposed first
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("age") === "1") setOpen(false);
    } catch {}
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return {
    open,
    denied,
    confirm() {
      try { sessionStorage.setItem("age", "1"); } catch {}
      setOpen(false);
    },
    deny: () => setDenied(true),
  };
}