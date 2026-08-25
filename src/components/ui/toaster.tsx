/**
 * @copyright 2025 David Alves
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { AnimatePresence } from "motion/react";

/**
 * Custom modules
 */
import { toast, useToasts } from "@/hooks/use-toast";

/**
 * Components
 */
import { Toast } from "@/components/ui/toast";

export function Toaster() {
  const toasts = useToasts();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[100] flex flex-col-reverse gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-full sm:max-w-sm"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((item) => (
          <Toast key={item.id} toast={item} onDismiss={toast.dismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}
