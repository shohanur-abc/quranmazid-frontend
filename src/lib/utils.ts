import { RANGE_MAP } from "@/constants/range-map";
import { ViewType } from "@/types";
import { clsx, type ClassValue } from "clsx"
import { notFound } from "next/navigation";
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export async function withTiming<T>(label: string, fn: () => T | Promise<T>): Promise<T> {
  const start = performance.now();

  const result = await fn();

  const end = performance.now();

  const duration = (end - start).toFixed(2);

  console.log(
    `%c${label}: ${duration}ms`,
    "color: cyan; font-weight: bold;"
  );

  return result;
}


export function validateRange(type: unknown, value: unknown) {
  if (typeof type !== "string" || !(type in RANGE_MAP)) {
    notFound();
  }

  const [min, max] = RANGE_MAP[type as ViewType];

  const n = Number(value);

  if (!Number.isFinite(n) || n < min || n > max) {
    notFound();
  }

  return n;
}