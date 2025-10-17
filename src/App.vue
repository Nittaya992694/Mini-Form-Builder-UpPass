<template>
  <NotificationToast />

  <!-- Header -->
  <header class="bg-white shadow-md sticky top-0 z-50">
    <nav class="container mx-auto px-6 py-4 flex justify-between items-center">
      <!-- Logo / Brand -->
      <RouterLink to="/" class="text-2xl font-bold text-indigo-600 hover:text-indigo-700 transition-colors duration-200">
        UpPass Forms
      </RouterLink>

      <!-- Nav (empty for now, can add links if needed) -->
      <div class="flex items-center gap-4">
        <!-- Future nav items can go here -->
      </div>
    </nav>
  </header>

  <!-- Main Content -->
  <main class="min-h-[80vh]">
    <RouterView />
  </main>

  <!-- Footer -->
  <footer class="bg-gray-50 border-t border-gray-200 mt-10">
    <div class="container mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
      <p class="text-gray-600 text-sm">
        &copy; {{ new Date().getFullYear() }} UpPass Forms. All rights reserved.
      </p>
      <div class="flex gap-4">
        <a href="#" class="text-gray-500 hover:text-indigo-600 transition-colors text-sm">Privacy Policy</a>
        <a href="#" class="text-gray-500 hover:text-indigo-600 transition-colors text-sm">Terms of Service</a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import NotificationToast from '@/components/notifications/NotificationToast.vue';
</script>
