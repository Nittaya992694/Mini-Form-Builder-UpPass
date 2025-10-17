<template>
  <div class="space-y-6">
    <FieldWrapper
      v-for="field in schemaItems"
      :key="field.name"
      :field="field"
      :form-data="formData"
      :form-errors="formErrors"
      :readonly="readonly"
    >
      <component
        :is="getInputComponent(field.type)"
        v-model="formData[field.name]"
        :field="field"
        :error-msg="formErrors[field.name]"
        :readonly="readonly"
      />
    </FieldWrapper>
  </div>
</template>

<script setup lang="ts">
import type { Field } from '@/types/formSchema';
import TextInput from './inputs/TextInput.vue';
import NumberInput from './inputs/NumberInput.vue';
import RadioInput from './inputs/RadioInput.vue';
import SelectInput from './inputs/SelectInput.vue';
import DateInput from './inputs/DateInput.vue';
import FieldWrapper from './FieldWrapper.vue';

const props = defineProps<{
  schemaItems: Field[];
  formData: Record<string, any>;
  formErrors: Record<string, string>;
  readonly?: boolean;
}>();

const { schemaItems, formData, formErrors, readonly = false } = props;

// ฟังก์ชันเลือก component ตาม type
const getInputComponent = (type: string) => {
  switch(type) {
    case 'Text': return TextInput;
    case 'Number': return NumberInput;
    case 'Radio': return RadioInput;
    case 'Select': return SelectInput;
    case 'Date': return DateInput;
    default: return TextInput;
  }
};
</script>
