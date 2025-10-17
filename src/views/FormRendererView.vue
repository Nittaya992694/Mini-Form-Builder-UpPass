<template>
  <div class="min-h-screen bg-gray-50 flex justify-center items-start pt-16">
    <div class="w-full max-w-2xl bg-white p-8 rounded-xl shadow-2xl border border-gray-100">
      <h1 class="text-3xl font-bold mb-6 text-indigo-700 border-b pb-2">
        {{ formLabel || 'แบบฟอร์ม' }}
      </h1>
      <p class="text-gray-500 mb-8">กรุณากรอกข้อมูลตามแบบฟอร์มด้านล่าง</p>

      <form v-if="schemaItems.length" @submit.prevent="handleSubmit">
        <Renderer
          :schema-items="visibleFieldList"
          v-model:form-data="formData"
          :form-errors="validationErrors"
        />

        <div class="mt-10 pt-4 border-t flex justify-end">
          <button
            type="submit"
            class="px-8 py-3 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition shadow-lg shadow-indigo-400/50"
          >
            ส่งใบลา
          </button>
        </div>
      </form>

      <p v-else class="text-center text-gray-500 italic pt-10">
        ไม่มีฟอร์มให้กรอก โปรดกลับไปสร้างฟอร์มที่ Builder
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import Renderer from '@/components/form/Renderer.vue';
import type { Field, FormSchema } from '@/types/formSchema';
import Swal from 'sweetalert2';

const schemaItems = ref<Field[]>([]);
const formData = ref<Record<string, any>>({});
const validationErrors = ref<Record<string, string>>({});
const formLabel = ref<string>('');

// Load schema
onMounted(() => {
  try {
    const schemaStr = localStorage.getItem('user_form_schema');
    if (!schemaStr) return;

    const schema: FormSchema = JSON.parse(schemaStr);
    formLabel.value = schema.label || 'แบบฟอร์ม';

    let items = Object.values(schema.items);

    // ลบ leave_date เดิม
    items = items.filter(f => f.name !== 'leave_date');

    // เพิ่ม leave_range
    items.push({
      name: 'leave_range',
      type: 'Date',
      display: { label: 'ช่วงวันที่ลา' },
      rule: 'required',
      props: { isRange: true },
      builder: { type: 'date' }
    });

    // เพิ่ม NumberInput ลากี่วัน สำหรับ User
    if (!items.find(f => f.name === 'days')) {
      const daysField = schema.items['days'];
      if (daysField) {
        items.push({ ...daysField, builder: { type: 'simple_input' } });
      }
    }

    schemaItems.value = items;
    resetFormData(); // initialize form data
  } catch (error) {
    console.error('โหลด schema ล้มเหลว', error);
    Swal.fire({
      icon: 'error',
      title: 'เกิดข้อผิดพลาด',
      text: 'ไม่สามารถโหลดฟอร์มได้',
      timer: 2500,
      showConfirmButton: false,
      position: 'top-end',
      toast: true
    });
  }
});

// สำหรับ User แสดงทุก field
const visibleFieldList = computed(() => schemaItems.value);

// รีเซ็ต formData
const resetFormData = () => {
  const data: Record<string, any> = {};
  schemaItems.value.forEach(f => {
    if (f.type === 'Date' && f.props?.isRange) {
      data[f.name] = { start: '', end: '' };
    } else if (f.type === 'Number') {
      data[f.name] = f.prefill?.value ?? 0;
    } else {
      data[f.name] = f.prefill?.value ?? null;
    }
  });
  formData.value = { ...data }; // เปลี่ยน reference เพื่อ trigger reactive update
  validationErrors.value = {}; // เคลียร์ error ด้วย
};

// Validation
const runValidation = (): boolean => {
  const errors: Record<string, string> = {};
  let isValid = true;

  visibleFieldList.value.forEach(f => {
    const val = formData.value[f.name];

    if (f.rule === 'required') {
      if (f.type === 'Date' && f.props?.isRange) {
        if (!val || !val.start || !val.end) {
          errors[f.name] = `${f.display.label} ต้องกรอก`;
          isValid = false;
        }
      } else if (f.type === 'Number') {
        if (val === null || val === undefined || isNaN(Number(val))) {
          errors[f.name] = `${f.display.label} ต้องกรอกตัวเลข`;
          isValid = false;
        }
      } else {
        if (!val || (typeof val === 'string' && !val.trim())) {
          errors[f.name] = `${f.display.label} ต้องกรอก`;
          isValid = false;
        }
      }
    }
  });

  validationErrors.value = errors;
  return isValid;
};

// Submit
const handleSubmit = () => {
  if (runValidation()) {
    console.log('Form Submitted:', JSON.parse(JSON.stringify(formData.value)));

    Swal.fire({
      icon: 'success',
      title: 'ส่งใบลาสำเร็จ!',
      text: 'ข้อมูลถูกบันทึกเรียบร้อยแล้ว',
      timer: 2000,
      showConfirmButton: false,
      position: 'top-end',
      toast: true
    }).then(() => {
      // รีเซ็ตค่า form ก่อน reload (ไม่จำเป็นแต่ดี)
      const newData: Record<string, any> = {};
      schemaItems.value.forEach(f => {
        if (f.type === 'Date' && f.props?.isRange) {
          newData[f.name] = { start: '', end: '' };
        } else if (f.type === 'Number') {
          newData[f.name] = f.prefill?.value ?? 0;
        } else {
          newData[f.name] = f.prefill?.value ?? null;
        }
      });
      formData.value = { ...newData };
      validationErrors.value = {};

      // Reload หน้าใหม่
      location.reload();
    });
  } else {
    Swal.fire({
      icon: 'error',
      title: 'พบข้อผิดพลาด!',
      text: 'กรุณาตรวจสอบข้อมูลที่กรอก',
      position: 'top-end',
      toast: true,
      timer: 2000,
      showConfirmButton: false
    });
  }
};
</script>
