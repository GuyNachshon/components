"use client";
import type {ComponentType,CSSProperties,ReactNode} from 'react';
import {render,toast as originalToast} from './toaster-original.js';
export type ToasterPosition='top-left'|'top-center'|'top-right'|'bottom-left'|'bottom-center'|'bottom-right';
export interface ToasterProps {
  /** Screen corner or edge for the stack. */
  position?: ToasterPosition;
  /** Render in normal flow instead of fixed to the viewport. */
  inline?: boolean;
  /** Only shows toasts created with the same `toaster` id. Omit for the default stack. */
  id?: string;
  /** Auto-dismiss delay in ms. */
  duration?: number;
  visibleToasts?: number;
  expand?: boolean;
  /** Distance from the viewport edge in px. */
  offset?: number;
  gap?: number;
  /** Key that moves focus into the stack. Pass null to disable. */
  hotkey?: string | null;
  hairline?: boolean;
  closeButton?: boolean;
  /** Accessible name of the notification region. */
  label?: string;
  className?: string;
  style?: CSSProperties & Record<`--${string}`,string|number>;
}
export interface ToastOptions {
  id?: string;
  description?: ReactNode;
  duration?: number;
  /** Id of the Toaster that should show this toast. */
  toaster?: string;
  icon?: ReactNode;
  action?: {label: ReactNode; onClick: () => void};
  onDismiss?: (id: string) => void;
}
export interface ToastApi {
  (title: ReactNode, options?: ToastOptions): string;
  success(title: ReactNode, options?: ToastOptions): string;
  error(title: ReactNode, options?: ToastOptions): string;
  info(title: ReactNode, options?: ToastOptions): string;
  loading(title: ReactNode, options?: ToastOptions): string;
  promise<T>(value: Promise<T>|(() => Promise<T>), messages: {loading: ReactNode; success: ReactNode|((value: T) => ReactNode); error: ReactNode|((reason: unknown) => ReactNode)}, options?: ToastOptions): Promise<T>;
  dismiss(id?: string): void;
}
/** Toast store API. Mount a Toaster to display what it creates. */
export const toast=originalToast as unknown as ToastApi;
/** Original notification stack with a module-level toast store, drag and keyboard inspection, and reduced-motion support. */
export const Toaster=render as unknown as ComponentType<ToasterProps>;
