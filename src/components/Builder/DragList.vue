<template>
  <Draggable
    v-model="internalItems"
    item-key="name"
    handle=".drag-handle"
    @end="onEnd"
    animation="150"
    tag="div"
  >
    <!-- ใช้ v-for แทน slot -->
    <div
      v-for="(element, index) in internalItems"
      :key="element.name"
      class="p-3 mb-2 bg-white rounded border flex items-center justify-between shadow-sm"
    >
      <div class="flex items-center gap-3">
        <span class="drag-handle cursor-grab text-gray-400">☰</span>
        <div>
          <div class="font-medium text-sm">
            {{ element.display?.label || element.name }}
          </div>
          <div class="text-xs text-gray-500">{{ element.type }}</div>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button
          @click="$emit('edit', element.name)"
          class="px-2 py-1 text-sm bg-indigo-600 text-white rounded"
        >
          Edit
        </button>
        <button
          @click="$emit('remove', element.name)"
          class="px-2 py-1 text-sm bg-red-50 text-red-600 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  </Draggable>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';
import Draggable from 'vuedraggable';
import type { Field } from '@/types/formSchema';

const props = defineProps<{ items: Field[] }>();
const emits = defineEmits<{
  (e: 'update:items', items: Field[]): void;
  (e: 'edit', id: string): void;
  (e: 'remove', id: string): void;
}>();

const internalItems = ref<Field[]>(props.items ? [...props.items] : []);

watch(
  () => props.items,
  (v) => {
    internalItems.value = v ? [...v] : [];
  },
  { deep: true }
);

function onEnd() {
  emits('update:items', internalItems.value.slice());
}
</script>

<style scoped>
.drag-handle {
  user-select: none;
}
</style>
