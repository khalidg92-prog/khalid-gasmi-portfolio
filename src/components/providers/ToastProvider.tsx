"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

interface Toast {
  id: number;
  text: string;
  warning: boolean;
  visible: boolean;
}

type ShowToast = (text: string, warning?: boolean) => void;

const ToastContext = createContext<ShowToast | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const show = useCallback<ShowToast>((text, warning = false) => {
    const id = ++nextId.current;
    setToasts((list) => [...list, { id, text, warning, visible: false }]);
    const set = (visible: boolean) => setToasts((list) => list.map((t) => (t.id === id ? { ...t, visible } : t)));
    timers.current.push(
      window.setTimeout(() => set(true), 20),
      window.setTimeout(() => set(false), 3000),
      window.setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3300),
    );
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-5 bottom-5 z-[60] flex flex-col gap-2 sm:end-auto sm:w-96"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className={`glass-panel pointer-events-auto flex items-center gap-3 rounded-xl px-4 py-3 text-xs text-white shadow-2xl transition-all duration-300 sm:text-sm ${
              toast.warning ? "border-amber-gold/60" : "border-cyber-cyan/60"
            } ${toast.visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
          >
            <i
              aria-hidden
              className={`fa-solid text-base ${
                toast.warning ? "fa-circle-exclamation text-amber-gold" : "fa-circle-check text-cyber-cyan"
              }`}
            />
            <span>{toast.text}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
