<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4"
    @click="$emit('close')"
  >
    <div
      class="bg-white rounded-xl shadow-2xl w-full max-w-lg transition-transform transform translate-y-0"
      @click.stop
    >
      <!-- HEADER -->
      <div class="p-6 border-b flex justify-between items-center">
        <h3 class="text-xl font-bold text-indigo-700">
          แก้ไข Field: {{ currentConfig?.display?.label || fieldName }}
        </h3>
        <button
          @click="$emit('close')"
          class="text-gray-400 hover:text-gray-600 text-2xl leading-none"
        >
          &times;
        </button>
      </div>

      <!-- BODY -->
      <div
        class="p-6 space-y-4 max-h-[70vh] overflow-y-auto"
        v-if="currentConfig"
      >
        <!-- Basic -->
        <h4 class="font-semibold text-gray-700 border-b pb-1">Basic Settings</h4>
        <div class="space-y-2">
          <label class="block text-sm font-medium text-gray-700">Label</label>
          <input
            v-model="currentConfig.display.label"
            type="text"
            class="w-full border p-2 rounded-md"
          />

          <label class="block text-sm font-medium text-gray-700">Placeholder</label>
          <input
            v-model="currentConfig.display.placeholder"
            type="text"
            class="w-full border p-2 rounded-md"
          />

          <label class="block text-sm font-medium text-gray-700">Name (Key)</label>
          <input
            :value="currentConfig.name"
            disabled
            type="text"
            class="w-full border p-2 rounded-md bg-gray-100"
          />
        </div>

        <!-- Validation -->
        <h4 class="font-semibold text-gray-700 border-b pb-1 pt-4">
          Validation & Rules
        </h4>
        <div class="flex items-center space-x-4">
          <label class="block text-sm font-medium text-gray-700">Rule</label>
          <select v-model="currentConfig.rule" class="border p-2 rounded-md">
            <option value="optional">Optional</option>
            <option value="required">Required</option>
          </select>
        </div>

        <!-- Visible -->
        <h4 class="font-semibold text-gray-700 border-b pb-1 pt-4">
          Visible Logic (JSON)
        </h4>
        <p class="text-xs text-gray-500 mb-2">
          เช่น {"duration": "required|is:full"}
        </p>
        <textarea
          v-model="visibleJson"
          rows="3"
          class="w-full border p-2 rounded-md font-mono text-xs"
        ></textarea>

        <!-- Number constraints -->
        <template
          v-if="currentConfig.type === 'Number' && currentConfig.value_constraints"
        >
          <h4 class="font-semibold text-gray-700 border-b pb-1 pt-4">
            Number Constraints
          </h4>
          <label class="block text-sm font-medium text-gray-700"
            >Maximum Value</label
          >
          <input
            v-model.number="currentConfig.value_constraints.maximum"
            type="number"
            class="w-full border p-2 rounded-md"
          />
          <div class="flex items-center space-x-2">
            <input
              type="checkbox"
              v-model="allowDecimal"
              class="h-4 w-4 text-indigo-600"
            />
            <label class="text-sm font-medium text-gray-700"
              >Allow Decimal</label
            >
          </div>
        </template>

        <!-- Select/Radio -->
        <template v-if="currentConfig.type === 'Radio' || currentConfig.type === 'Select'">
          <h4 class="font-semibold text-gray-700 border-b pb-1 pt-4">
            Enum Options (สูงสุด 5)
          </h4>

          <div class="space-y-2">
            <div
              v-for="(opt, i) in enumOptions"
              :key="i"
              class="flex items-center space-x-2"
            >
              <input
                v-model="opt.label"
                placeholder="Label"
                class="flex-1 border p-2 rounded-md"
              />
              <input
                v-model="opt.value"
                placeholder="Value"
                class="flex-1 border p-2 rounded-md"
              />
              <button
                @click="removeOption(i)"
                class="px-2 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
              >
                ✕
              </button>
            </div>

            <button
              @click="addOption"
              :disabled="enumOptions.length >= 5"
              class="mt-2 px-3 py-1 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-gray-400"
            >
              + Add Option
            </button>
          </div>
        </template>
      </div>

      <!-- FOOTER -->
      <div class="p-4 border-t flex justify-end space-x-3">
        <button
          @click="$emit('close')"
          class="px-4 py-2 text-gray-600 rounded-md hover:bg-gray-100"
        >
          Cancel
        </button>
        <button
          @click="saveConfig"
          :disabled="!currentConfig"
          class="px-4 py-2 bg-indigo-600 text-white rounded-md shadow-md hover:bg-indigo-700 disabled:bg-gray-400"
        >
          Save Changes
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useFormStore } from '@/stores/forms';
import type { Field, EnumOption } from '@/types/formSchema';

const props = defineProps<{
  fieldName: string;
  isOpen: boolean;
}>();

const emits = defineEmits<{
  (e: 'close'): void;
  (e: 'update-config', fieldName: string, config: Field): void;
}>();

const store = useFormStore();
const currentConfig = ref<Field | null>(null);
const visibleJson = ref('');
const enumOptions = ref<EnumOption[]>([]);

const allowDecimal = computed({
  get: () => currentConfig.value?.value_constraints?.allow_decimal === 1,
  set: (val) => {
    if (currentConfig.value?.value_constraints) {
      currentConfig.value.value_constraints.allow_decimal = val ? 1 : 0;
    }
  },
});

watch(
  () => props.isOpen,
  (newVal) => {
    if (newVal) {
      const original = store.items[props.fieldName];
      if (original) {
        const cloned: Field = JSON.parse(JSON.stringify(original));
        if (!cloned.display.placeholder) cloned.display.placeholder = '';
        if (cloned.type === 'Radio' || cloned.type === 'Select') {
          cloned.enum = cloned.enum || [];
          enumOptions.value = [...cloned.enum];
        } else {
          enumOptions.value = [];
        }
        if (cloned.type === 'Number' && !cloned.value_constraints) {
          cloned.value_constraints = { maximum: 1000000, allow_decimal: 0 };
        }
        currentConfig.value = cloned;
        visibleJson.value = JSON.stringify(original.visible || {}, null, 2);
      }
    } else {
      currentConfig.value = null;
      visibleJson.value = '';
      enumOptions.value = [];
    }
  },
  { immediate: true }
);

const addOption = () => {
  if (enumOptions.value.length < 5) {
    enumOptions.value.push({ label: '', value: '' });
  }
};
const removeOption = (i: number) => enumOptions.value.splice(i, 1);

const saveConfig = () => {
  if (!currentConfig.value) return;

  try {
    const parsedVisible = JSON.parse(visibleJson.value.trim() || '{}');
    currentConfig.value.visible =
      Object.keys(parsedVisible).length > 0 ? parsedVisible : undefined;
  } catch {
    alert('รูปแบบ Visible Logic (JSON) ไม่ถูกต้อง!');
    return;
  }

  if (currentConfig.value.type === 'Radio' || currentConfig.value.type === 'Select') {
    currentConfig.value.enum = enumOptions.value.filter(
      (o) => o.label.trim() && o.value !== ''
    );
  }

  emits('update-config', props.fieldName, currentConfig.value);
  emits('close');
};
</script>
