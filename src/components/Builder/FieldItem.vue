<template>
  <div class="group flex items-center p-4 border rounded-lg bg-white shadow-sm hover:border-indigo-400 transition">
    <div class="drag-handle cursor-grab text-gray-400 hover:text-indigo-600 transition p-2 mr-3">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
    </div>
    <div class="flex-grow">
      <!-- 🔑 FIX: ใช้ Non-Null Assertion บน display! -->
      <span class="font-bold text-gray-800">{{ field.display!.label }}</span>
      <span class="ml-2 text-sm text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full">{{ field.type }}</span>
      <p v-if="field.rule === 'required'" class="text-xs text-red-500">Required</p>
    </div>
    <div class="flex space-x-2 opacity-0 group-hover:opacity-100 transition">
        <button @click="$emit('edit-config')" title="Edit Config" class="p-2 text-indigo-600 hover:bg-indigo-50 rounded-full">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
        </button>
        <button @click="$emit('delete-field')" title="Delete Field" class="p-2 text-red-600 hover:bg-red-50 rounded-full">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
        </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Field } from '@/types/formSchema';

defineProps<{
  // ใช้ Type Field ที่นำเข้าจาก Type Schema
  field: Field;
}>();
defineEmits(['edit-config', 'delete-field']);
</script>
