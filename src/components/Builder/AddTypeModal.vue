<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
    <div class="bg-white rounded-xl shadow-2xl w-full max-w-md" @click.stop>
      <div class="p-6 border-b flex justify-between items-center">
        <h3 class="text-xl font-bold text-indigo-700">เพิ่ม Field ใหม่</h3>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
      </div>
      
      <div class="p-6 space-y-4">
        <h4 class="font-semibold text-gray-700">เลือกประเภท Input</h4>
        <div class="grid grid-cols-2 gap-4">
            <button 
                v-for="type in availableTypes" 
                :key="type.name"
                @click="selectType(type.type)"
                class="flex flex-col items-center justify-center p-4 border-2 border-dashed rounded-lg hover:border-pink-500 hover:bg-pink-50 transition"
            >
                <span class="text-2xl">{{ type.icon }}</span>
                <span class="font-medium mt-1">{{ type.name }}</span>
            </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FieldType } from '@/types/formSchema';
defineProps<{ isOpen: boolean }>();
const emits = defineEmits(['close', 'add-field']);

const availableTypes = [
    { name: 'Text Input', icon: '📝', type: 'Text' as FieldType },
    { name: 'Number Input', icon: '🔢', type: 'Number' as FieldType },
    { name: 'Radio Choice', icon: '🔘', type: 'Radio' as FieldType },
    { name: 'Select Dropdown', icon: '🔽', type: 'Select' as FieldType },
];

const selectType = (type: FieldType) => {
    emits('add-field', type);
};
</script>