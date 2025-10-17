<template>
  <select
    v-model="internalValue"
    :disabled="readonly"
    class="border border-gray-300 rounded-lg w-full p-2 focus:ring-2 focus:ring-indigo-400 outline-none disabled:bg-gray-100"
  >
    <option value="">-- โปรดเลือก --</option>
    <option v-for="(opt, i) in field.enum" :key="i" :value="opt.value">{{ opt.label }}</option>
  </select>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Field } from '@/types/formSchema';

const props = defineProps<{
  modelValue: string | number | null;
  field: Field;
  readonly?: boolean;
}>();

const emit = defineEmits(['update:modelValue']);

const internalValue = ref<string | number | null>(props.modelValue ?? null);

watch(internalValue, val => emit('update:modelValue', val));
watch(() => props.modelValue, val => {
  if ((val ?? null) !== internalValue.value) internalValue.value = val ?? null;
});
</script>
