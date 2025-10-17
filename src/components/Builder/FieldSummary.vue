<template>
  <div class="flex items-center justify-between p-2 bg-white border rounded">
    <div class="flex items-center gap-3">
      <span class="drag-handle cursor-grab text-gray-400">☰</span>
      <div>
        <div class="font-medium text-sm">{{ field.display?.label || field.name }}</div>
        <div class="text-xs text-gray-500">{{ field.type }}</div>
      </div>
    </div>
    <div class="flex gap-2">
      <button @click="$emit('edit', field.name)" class="px-2 py-1 text-sm bg-indigo-600 text-white rounded">Edit</button>
      <button @click="$emit('remove', field.name)" class="px-2 py-1 text-sm bg-red-50 text-red-600 rounded">Delete</button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { Field } from '@/types/formSchema';
const props = defineProps<{ field: Field }>();
const emits = defineEmits<{
  (e: 'edit', id: string): void;
  (e: 'remove', id: string): void;
}>();
</script>

<style scoped></style>
