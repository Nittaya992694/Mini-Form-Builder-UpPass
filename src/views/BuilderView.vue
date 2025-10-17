<template>
  <div class="min-h-screen bg-gray-50 flex">
    <!-- Builder Panel -->
    <div class="w-1/3 bg-white border-r p-6 shadow-xl">
      <h1 class="text-3xl font-extrabold text-indigo-700 mb-6">Form Builder (Admin)</h1>

      <div class="mb-6 space-y-4">
        <h2 class="text-xl font-bold text-gray-800 border-b pb-2">Schema Editor</h2>
        <div class="flex items-center space-x-2">
          <label class="font-medium text-gray-700">Form Label:</label>
          <input v-model="store.formLabel" type="text" class="border p-1 rounded-md flex-grow" />
        </div>

        <div class="flex items-center space-x-2">
          <select v-model="newFieldType" class="border p-2 rounded-md flex-grow">
            <option value="Text">Text</option>
            <option value="Number">Number</option>
            <option value="Radio">Radio</option>
            <option value="Select">Select</option>
            <option value="Date">Date</option>
          </select>
          <button @click="openModal"
            class="py-2 px-4 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 transition">
            + เพิ่มฟิลด์ใหม่
          </button>
        </div>

        <button @click="downloadSchema"
          class="w-full py-2 border border-indigo-600 text-indigo-600 font-semibold rounded-lg shadow-md hover:bg-indigo-50 transition mt-2">
          Export Schema JSON
        </button>
      </div>

      <!-- Draggable Field List -->
      <h2 class="text-xl font-bold text-gray-800 border-b pb-2 mb-4 mt-8">Field Order (Drag & Drop)</h2>
      <div class="max-h-[60vh] overflow-y-auto pr-2">
        <draggable
          v-model="store.itemOrder"
          tag="div"
          handle=".drag-handle"
          itemKey="element"
          class="space-y-3"
          animation="150"
        >
          <template #item="{ element }">
            <FieldItem 
              :field="store.items[element]" 
              @edit-config="openEditor(element)"
              @delete-field="handleDeleteField(element)" 
            />
          </template>
        </draggable>
      </div>
    </div>

    <!-- Form Renderer Preview -->
    <div class="w-2/3 p-6 bg-gray-100">
      <h1 class="text-3xl font-extrabold text-gray-800 mb-6">Form Preview</h1>
      <div class="bg-white p-8 rounded-xl shadow-2xl max-w-2xl mx-auto">
        <h2 class="text-2xl font-bold text-gray-700 mb-6">{{ store.formLabel }}</h2>

        <div class="space-y-6">
          <div v-for="field in store.orderedItems" :key="field.name"
            class="p-3 border-l-4 border-indigo-300 bg-indigo-50 rounded-r-md">
            <p class="font-semibold text-gray-900">{{ field.display.label }} ({{ field.type }})</p>
            <p class="text-sm text-gray-500 italic">Input Field Placeholder...</p>
          </div>

          <p v-if="store.itemOrder.length === 0" class="text-center text-gray-500 italic pt-10">
            กรุณาเพิ่ม Field ใหม่ใน Builder Panel ด้านซ้าย
          </p>
        </div>

        <div class="mt-8 pt-4 border-t">
          <button
            @click="openFormRenderer"
            class="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition">
            บันทึกฟอร์ม
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Add Field Modal -->
  <ConfigEditorModal
    :is-open="isNewFieldModalOpen"
    :field-name="editingFieldName"
    @close="isNewFieldModalOpen = false"
    @update-config="handleNewField"
  />

  <!-- Edit Config Modal -->
  <ConfigEditorModal
    :is-open="isEditConfigModalOpen"
    :field-name="editingFieldName"
    @close="isEditConfigModalOpen = false"
    @update-config="handleEditConfig"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import draggable from 'vuedraggable';
import { useFormStore } from '@/stores/forms';
import FieldItem from '@/components/Builder/FieldItem.vue';
import ConfigEditorModal from '@/components/Builder/ConfigEditorModal.vue';
import type { Field } from '@/types/formSchema';
import Swal, { SweetAlertResult } from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import { useRouter } from 'vue-router';

const store = useFormStore();
const router = useRouter();

const isEditConfigModalOpen = ref(false);
const isNewFieldModalOpen = ref(false);
const editingFieldName = ref('');
const newFieldType = ref<'Text' | 'Number' | 'Radio' | 'Select' | 'Date'>('Text');

const openEditor = (name: string) => {
  editingFieldName.value = name;
  isEditConfigModalOpen.value = true;
};

const openModal = () => {
  const newName = `field_${Date.now()}`;
  let builderType: 'simple_input' | 'simple_choice' | 'date' = 'simple_input';
  if (newFieldType.value === 'Radio' || newFieldType.value === 'Select') builderType = 'simple_choice';
  if (newFieldType.value === 'Date') builderType = 'date';

  const newField: Field = {
    name: newName,
    type: newFieldType.value,
    display: { label: `New ${newFieldType.value} Field`, placeholder: 'Placeholder' },
    rule: 'optional',
    builder: { type: builderType }
  };

  if (newFieldType.value === 'Radio' || newFieldType.value === 'Select') {
    newField.display.options = [
      { label: 'Option 1', value: 1 },
      { label: 'Option 2', value: 2 }
    ];
    newField.enum = [
      { label: 'Option 1', value: 1 },
      { label: 'Option 2', value: 2 }
    ];
  }

  store.addField(newField);
  editingFieldName.value = newName;
  isNewFieldModalOpen.value = true;
};

const handleNewField = (fieldName: string, newConfig: Field) => {
  store.updateFieldConfig(fieldName, newConfig);
  if (!store.itemOrder.includes(fieldName)) store.itemOrder.push(fieldName);
  isNewFieldModalOpen.value = false;
  Swal.fire({
    icon: 'success',
    title: 'เพิ่ม Field สำเร็จ!',
    text: `Field "${newConfig.display.label}" ถูกเพิ่มเรียบร้อยแล้ว`,
    timer: 2000,
    showConfirmButton: false,
    position: 'top-end',
    toast: true
  });
};

const handleEditConfig = (fieldName: string, newConfig: Field) => {
  store.updateFieldConfig(fieldName, newConfig);
  isEditConfigModalOpen.value = false;
  Swal.fire({
    icon: 'success',
    title: 'บันทึก Field สำเร็จ!',
    text: `Field "${newConfig.display.label}" ถูกแก้ไขเรียบร้อยแล้ว`,
    timer: 2000,
    showConfirmButton: false,
    position: 'top-end',
    toast: true
  });
};

const handleDeleteField = (fieldName: string) => {
  Swal.fire({
    icon: 'warning',
    title: 'คุณแน่ใจหรือไม่?',
    text: `Field "${store.items[fieldName].display.label}" จะถูกลบ`,
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'ลบเลย',
    cancelButtonText: 'ยกเลิก'
  }).then((result: SweetAlertResult) => {
    if (result.isConfirmed) {
      store.deleteField(fieldName);
      Swal.fire({
        icon: 'success',
        title: 'ลบสำเร็จ!',
        timer: 1500,
        showConfirmButton: false,
        position: 'top-end',
        toast: true
      });
    }
  });
};

const downloadSchema = () => {
  const schemaJson = JSON.stringify(store.exportSchema, null, 2);
  const blob = new Blob([schemaJson], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${store.formLabel || 'form_schema'}.json`;
  link.click();
  URL.revokeObjectURL(url);
  Swal.fire({
    icon: 'success',
    title: 'ดาวน์โหลดเรียบร้อยแล้ว!',
    timer: 1500,
    showConfirmButton: false,
    position: 'top-end',
    toast: true
  });
};

const openFormRenderer = () => {
  try {
    localStorage.setItem('user_form_schema', JSON.stringify(store.exportSchema));
    const url = `${window.location.origin}/form`;
    window.open(url, '_blank');
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'เกิดข้อผิดพลาด',
      text: 'ไม่สามารถเปิดหน้า FormRenderer ได้',
    });
    console.error(error);
  }
};
</script>

<style scoped>
.drag-handle {
  cursor: grab;
}
</style>
