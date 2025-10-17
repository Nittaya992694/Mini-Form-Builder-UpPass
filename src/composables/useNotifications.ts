// src/composables/useNotifications.ts

import { ref } from 'vue';

type NotificationType = 'success' | 'error' | 'info' | 'warning';

interface Notification {
  id: number;
  message: string;
  type: NotificationType;
}

const notifications = ref<Notification[]>([]);
let nextId = 1;

export function useNotifications() {
  
  // Action: แสดงการแจ้งเตือนใหม่
  const notify = (message: string, type: NotificationType = 'info', duration: number = 3000) => {
    const newNotification: Notification = {
      id: nextId++,
      message,
      type,
    };
    
    // เพิ่มการแจ้งเตือน
    notifications.value.push(newNotification);
    
    // กำหนดเวลาซ่อนการแจ้งเตือน
    setTimeout(() => {
      dismiss(newNotification.id);
    }, duration);
  };
  
  // Action: ซ่อนการแจ้งเตือนด้วย ID
  const dismiss = (id: number) => {
    notifications.value = notifications.value.filter(n => n.id !== id);
  };
  
  // Helper functions
  const notifySuccess = (message: string) => notify(message, 'success');
  const notifyError = (message: string) => notify(message, 'error', 5000); // Error แสดงนานขึ้น
  const notifyInfo = (message: string) => notify(message, 'info');

  return {
    notifications,
    notify,
    notifySuccess,
    notifyError,
    notifyInfo,
    dismiss,
  };
}