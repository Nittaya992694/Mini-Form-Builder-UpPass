<template>
  <div class="flex flex-col space-y-2">
    <div class="flex space-x-2">
      <input
        type="date"
        v-model="localValue.start"
        :min="today"
        class="border p-2 rounded w-1/2"
      />
      <span class="self-center">ถึง</span>
      <input
        type="date"
        v-model="localValue.end"
        :min="localValue.start || today"
        class="border p-2 rounded w-1/2"
      />
    </div>
    <p v-if="errorMsg" class="text-red-600 text-sm">{{ errorMsg }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Field } from '@/types/formSchema';

type RangeValue = { start: string; end: string };

const props = defineProps<{
  field: Field;
  modelValue: RangeValue;
  errorMsg?: string;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', val: RangeValue): void;
}>();

const localValue = ref<RangeValue>({
  start: props.modelValue?.start ?? '',
  end: props.modelValue?.end ?? ''
});

// วันที่ปัจจุบันตามเวลาเครื่องผู้ใช้ (format YYYY-MM-DD)
const todayDate = new Date();
const today = todayDate.getFullYear() + '-' +
              String(todayDate.getMonth() + 1).padStart(2, '0') + '-' +
              String(todayDate.getDate()).padStart(2, '0');

watch(localValue, val => {
  if (val.start !== props.modelValue.start || val.end !== props.modelValue.end) {
    emit('update:modelValue', val);
  }
}, { deep: true });

watch(() => props.modelValue, val => {
  if (val.start !== localValue.value.start || val.end !== localValue.value.end) {
    localValue.value = { ...val };
  }
}, { deep: true });
</script>
