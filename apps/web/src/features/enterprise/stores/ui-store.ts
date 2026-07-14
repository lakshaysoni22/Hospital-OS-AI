"use client";

import { create } from "zustand";

export type ToastTone = "info" | "success" | "warning" | "danger";

export interface AppToast {
  readonly id: string;
  readonly message: string;
  readonly title: string;
  readonly tone: ToastTone;
}

interface UiState {
  readonly commandPaletteOpen: boolean;
  readonly mobileSidebarOpen: boolean;
  readonly notificationsOpen: boolean;
  readonly toasts: readonly AppToast[];
  readonly addToast: (toast: Omit<AppToast, "id">) => void;
  readonly dismissToast: (id: string) => void;
  readonly setCommandPaletteOpen: (open: boolean) => void;
  readonly setMobileSidebarOpen: (open: boolean) => void;
  readonly setNotificationsOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  commandPaletteOpen: false,
  mobileSidebarOpen: false,
  notificationsOpen: false,
  toasts: [],
  addToast: (toast) =>
    set((state) => ({
      toasts: [
        ...state.toasts.slice(-2),
        {
          ...toast,
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`
        }
      ]
    })),
  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id)
    })),
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
  setMobileSidebarOpen: (open) => set({ mobileSidebarOpen: open }),
  setNotificationsOpen: (open) => set({ notificationsOpen: open })
}));
