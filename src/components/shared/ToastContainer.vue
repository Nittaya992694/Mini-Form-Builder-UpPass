<template>
  <div class="fixed bottom-6 right-6 space-y-2 z-50">
    <div v-for="t in toasts" :key="t.id"
      :class="['px-4 py-2 rounded shadow', t.type === 'success' ? 'bg-green-600 text-white' : t.type === 'error' ? 'bg-red-600 text-white' : 'bg-gray-800 text-white']">
      {{ t.message }}
    </div>
  </div>
</template>

<script lang="ts" setup>
import { toasts } from '@/composables/useToast'
</script>

<style scoped></style>
