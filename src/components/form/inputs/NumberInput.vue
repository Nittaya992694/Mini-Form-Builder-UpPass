<template>
  <input
    type="number"
    v-model.number="internalValue"
    :readonly="readonly"
    class="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-indigo-400 outline-none disabled:bg-gray-100"
  />
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Field } from '@/types/formSchema';

const props = defineProps<{
  modelValue: number | null;
  field: Field;
  readonly?: boolean;
}>();

const emit = defineEmits(['update:modelValue']);

const internalValue = ref<number>(props.modelValue ?? 0);

watch(internalValue, val => emit('update:modelValue', val));
watch(() => props.modelValue, val => {
  if ((val ?? 0) !== internalValue.value) internalValue.value = val ?? 0;
});
</script>
