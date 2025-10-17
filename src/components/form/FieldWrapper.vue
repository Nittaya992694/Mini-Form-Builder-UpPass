<template>
  <div class="mb-5">
    <label class="block text-gray-800 font-semibold mb-1">
      {{ field.display?.label }}
      <span v-if="field.rule === 'required'" class="text-red-500">*</span>
    </label>

    <slot></slot>

    <p v-if="formErrors[field.name]" class="text-red-500 text-sm mt-1">
      {{ formErrors[field.name] }}
    </p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  field: any;
  formErrors: Record<string, string>;
}>();
</script>
