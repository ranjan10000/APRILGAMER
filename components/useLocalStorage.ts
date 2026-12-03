"use client";

import { useState, useEffect, useRef } from "react";

function readStorage<T>(key: string, initialValue: T): T {
  if (typeof window === "undefined") return initialValue;
  try {
    const saved = window.localStorage.getItem(key);
    return saved !== null ? (JSON.parse(saved) as T) : initialValue;
  } catch {
    return initialValue;
  }
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  // 👇 First render la ae localStorage la irundhu padikkum (0 flash varaadhu)
  const [value, setValue] = useState<T>(() => readStorage(key, initialValue));
  const isFirst = useRef(true);

  useEffect(() => {
    // First render la thirumba write pannaama skip
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);

  return [value, setValue] as const;
}