import { reactive, readonly } from 'vue';

type ToastType = 'success' | 'error' | 'info';
interface Toast {
  id: string;
  message: string;
  type: ToastType;
  timeout?: number;
}

const state = reactive<{ toasts: Toast[] }>({ toasts: [] });

export function useToast() {
  function show(message: string, type: ToastType = 'info', timeout = 4000) {
    const id = `t-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    const t: Toast = { id, message, type, timeout };
    state.toasts.push(t);
    if (timeout > 0) {
      setTimeout(() => {
        const idx = state.toasts.findIndex((x) => x.id === id);
        if (idx >= 0) state.toasts.splice(idx, 1);
      }, timeout);
    }
    return id;
  }

  function remove(id: string) {
    const idx = state.toasts.findIndex((x) => x.id === id);
    if (idx >= 0) state.toasts.splice(idx, 1);
  }

  return { show, remove };
}

export const toasts = readonly(state.toasts);
