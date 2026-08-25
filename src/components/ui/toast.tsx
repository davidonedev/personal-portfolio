/**
 * @copyright 2025 David Alves
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { motion } from "motion/react";
import { cva, type VariantProps } from "class-variance-authority";
import { CheckCircle2, XCircle, XIcon } from "lucide-react";

/**
 * Custom modules
 */
import { cn } from "@/lib/utils";

/**
 * Types
 */
import type { ToastItem } from "@/hooks/use-toast";

const toastVariants = cva(
  "pointer-events-auto relative flex w-full items-start gap-3 rounded-xl border bg-popover p-4 pr-9 shadow-lg font-syne",
  {
    variants: {
      variant: {
        success: "border-brand/30",
        error: "border-destructive/30",
      },
    },
    defaultVariants: {
      variant: "success",
    },
  }
);

const iconVariants = cva("mt-0.5 size-5 shrink-0", {
  variants: {
    variant: {
      success: "text-brand",
      error: "text-destructive",
    },
  },
  defaultVariants: {
    variant: "success",
  },
});

const icons = {
  success: CheckCircle2,
  error: XCircle,
} as const;

type ToastProps = {
  toast: ToastItem;
  onDismiss: (id: string) => void;
} & VariantProps<typeof toastVariants>;

export function Toast({ toast, onDismiss }: ToastProps) {
  const Icon = icons[toast.variant];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 60, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      role="status"
      className={cn(toastVariants({ variant: toast.variant }))}
    >
      <Icon className={cn(iconVariants({ variant: toast.variant }))} aria-hidden="true" />

      <div className="flex flex-col gap-0.5">
        <p className="text-sm font-semibold text-popover-foreground">
          {toast.title}
        </p>
        {toast.description && (
          <p className="text-sm text-muted-foreground">{toast.description}</p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Fechar notificação"
        className="absolute right-3 top-3 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring/50"
      >
        <XIcon className="size-4" />
      </button>
    </motion.div>
  );
}
