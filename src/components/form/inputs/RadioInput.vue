<template>
  <div class="flex flex-col gap-1">
    <label v-for="(opt, i) in field.enum" :key="i" class="flex items-center gap-2">
      <input
        type="radio"
        :name="field.name"
        :value="opt.value"
        v-model="internalValue"
        :disabled="readonly"
        class="text-indigo-600 focus:ring-indigo-500"
      />
      <span>{{ opt.label }}</span>
    </label>
  </div>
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
