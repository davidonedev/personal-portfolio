/**
 * @copyright 2025 David Alves
 * @license Apache-2.0
 */

import { useSyncExternalStore } from "react";

export type ToastVariant = "success" | "error";

export type ToastItem = {
  id: string;
  variant: ToastVariant;
  title: string;
  description?: string;
  duration: number;
};

type ToastOptions = {
  title?: string;
  duration?: number;
};

const DEFAULT_DURATION = 5000;

const DEFAULT_TITLES: Record<ToastVariant, string> = {
  success: "Sucesso",
  error: "Erro",
};

let toasts: ToastItem[] = [];
let idCounter = 0;
const listeners = new Set<() => void>();
const timers = new Map<string, ReturnType<typeof setTimeout>>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return toasts;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function dismiss(id: string) {
  const timer = timers.get(id);
  if (timer) {
    clearTimeout(timer);
    timers.delete(id);
  }

  toasts = toasts.filter((item) => item.id !== id);
  notify();
}

function push(variant: ToastVariant, description: string, options?: ToastOptions) {
  const id = `toast-${Date.now()}-${++idCounter}`;
  const duration = options?.duration ?? DEFAULT_DURATION;

  const item: ToastItem = {
    id,
    variant,
    title: options?.title ?? DEFAULT_TITLES[variant],
    description,
    duration,
  };

  toasts = [...toasts, item];
  notify();

  if (duration > 0) {
    timers.set(
      id,
      setTimeout(() => dismiss(id), duration)
    );
  }

  return id;
}

export const toast = {
  success: (description: string, options?: ToastOptions) =>
    push("success", description, options),
  error: (description: string, options?: ToastOptions) =>
    push("error", description, options),
  dismiss,
};

export const useToasts = () => useSyncExternalStore(subscribe, getSnapshot);
