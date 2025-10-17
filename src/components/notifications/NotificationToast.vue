<template>
  <div class="fixed top-5 right-5 z-[1000] space-y-3">
    <TransitionGroup name="list">
      <div 
        v-for="notification in notifications" 
        :key="notification.id"
        :class="['p-4 rounded-lg shadow-xl text-white max-w-sm transition-all duration-300 ease-out flex items-center justify-between', typeClasses[notification.type]]"
      >
        <div class="flex items-center">
            <span class="mr-3 text-lg">{{ iconMap[notification.type] }}</span>
            <p class="font-medium text-sm">{{ notification.message }}</p>
        </div>
        <button @click="dismiss(notification.id)" class="ml-4 text-white opacity-75 hover:opacity-100">&times;</button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { useNotifications } from '@/composables/useNotifications';

const { notifications, dismiss } = useNotifications();

const typeClasses = {
  success: 'bg-green-500',
  error: 'bg-red-600',
  info: 'bg-blue-500',
  warning: 'bg-yellow-600',
};

const iconMap = {
  success: '✅',
  error: '❌',
  info: 'ℹ️',
  warning: '⚠️',
};
</script>

<style scoped>
/* Transition Group Styles */
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}
</style>