<template>
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div class="bg-white p-4 rounded shadow w-96">
      <h4 class="font-medium mb-2">{{ title }}</h4>
      <p class="mb-4">{{ message }}</p>
      <div class="flex justify-end space-x-2">
        <button @click="$emit('cancel')" class="px-3 py-1 bg-gray-100 rounded">Cancel</button>
        <button @click="$emit('confirm')" class="px-3 py-1 bg-red-600 text-white rounded">Confirm</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{ visible: boolean; title: string; message: string; confirmText?: string; cancelText?: string }>();
</script>

<style scoped></style>
