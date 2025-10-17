<template>
  <div class="field-editor-panel p-6 bg-white rounded-lg shadow-md">
    <h3 class="text-xl font-semibold mb-4">Field Editor</h3>

    <div class="mb-4">
      <label for="field-label" class="block text-gray-700">Label</label>
      <input id="field-label" type="text" v-model="localField.display.label" class="mt-1 block w-full border border-gray-300 p-2 rounded-md">
    </div>

    <div class="mb-4">
      <label for="field-placeholder" class="block text-gray-700">Placeholder</label>
      <input id="field-placeholder" type="text" v-model="localField.display.placeholder" class="mt-1 block w-full border border-gray-300 p-2 rounded-md">
    </div>

    <div class="mb-6">
      <label class="inline-flex items-center">
        <input type="checkbox" v-model="isRequired" class="form-checkbox h-5 w-5 text-indigo-600">
        <span class="ml-2 text-gray-900">Required Field</span>
      </label>
    </div>

    <p @click="handleDelete" class="text-red-500 cursor-pointer mb-6 hover:text-red-700 transition duration-150">Delete Field</p>

    <div class="flex justify-end">
      <button 
        @click="applyChanges" 
        :class="buttonClasses" 
        :disabled="buttonText === 'Applying...'"
        class="text-white font-bold py-2 px-4 rounded transition-colors duration-300"
      >
        {{ buttonText }}
      </button>
    </div>
  </div>

  <ToastNotification 
    :message="toastMessage" 
    :type="toastType" 
    :show="showToastState" 
    @close="showToastState = false"
  />
</template>

<script setup>
import { ref, computed } from 'vue';

// ***********************************************
// 1. การประกาศ PROPS และ EMITS เพื่อแก้ไข Vue Warning
// ***********************************************
const props = defineProps({
    // สมมติว่ารับ Field Object เข้ามาผ่าน prop ชื่อ modelValue
    modelValue: {
        type: Object,
        required: true
    },
    // สามารถเพิ่ม props อื่นๆ เช่น allFields, fieldIndex ฯลฯ
});

const emit = defineEmits([
    'update:modelValue', // Event มาตรฐานสำหรับ v-model
    'delete'             // <<< แก้ไข Vue Warning: ประกาศ Custom Event 'delete'
]);

// ใช้ local ref เพื่อแก้ไขข้อมูลชั่วคราว (เพื่อไม่ให้แก้ไข prop โดยตรง)
const localField = ref({ ...props.modelValue }); 

// ***********************************************
// 2. State Management และ Computed Properties
// ***********************************************
const isRequired = computed({
    get: () => localField.value.rule === 'required',
    set: (val) => {
        localField.value.rule = val ? 'required' : '';
    }
});

// สถานะสำหรับปุ่มและ Notification
const buttonText = ref('Apply Changes');
const statusType = ref(''); // 'success', 'error', หรือ ''

// สถานะสำหรับ Toast
const showToastState = ref(false);
const toastMessage = ref('');
const toastType = ref(''); // 'success' หรือ 'error'

// Computed Class สำหรับปุ่ม: กำหนดสีตามสถานะ
const buttonClasses = computed(() => {
    switch (statusType.value) {
        case 'success':
            return 'bg-green-500 hover:bg-green-600';
        case 'error':
            return 'bg-red-500 hover:bg-red-600';
        default:
            return 'bg-indigo-600 hover:bg-indigo-700'; // สีเริ่มต้น
    }
});


// ***********************************************
// 3. ฟังก์ชันแจ้งเตือนและจัดการข้อมูล
// ***********************************************
// ฟังก์ชันแสดง Toast Notification (แทนที่ด้วยโค้ด Library จริง)
const showToast = (message, type) => {
    // ในโปรเจกต์จริง, แทนที่ด้วยฟังก์ชันของ Toast Library 
    // ตัวอย่างการใช้ State ภายใน Component นี้:
    toastMessage.value = message;
    toastType.value = type;
    showToastState.value = true;
};

// ฟังก์ชันจำลองการบันทึกข้อมูล (แทนที่ด้วยโค้ดจริงของคุณ)
const saveFieldData = async (data) => {
    // โค้ดจริง: ใช้ Store action หรือ Axios.post ไปยัง Backend
    
    // จำลอง: ล้มเหลว 30%
    if (Math.random() < 0.3) {
        // จำลอง throw error ที่เกิดขึ้นจริงเมื่อบันทึกล้มเหลว
        throw new Error("Failed to save data due to validation or server issue."); 
    }
    
    // จำลองการหน่วงเวลาการประมวลผล
    return new Promise(resolve => setTimeout(resolve, 800));
};

// ***********************************************
// 4. ฟังก์ชันหลัก Apply Changes
// ***********************************************
const applyChanges = async () => {
    buttonText.value = 'Applying...';
    statusType.value = '';

    try {
        // 1. เรียกฟังก์ชันบันทึกข้อมูล (และรอผล)
        await saveFieldData(localField.value); 
        
        // 2. เมื่อสำเร็จ: อัปเดต Parent ผ่าน v-model
        emit('update:modelValue', localField.value);
        
        // 3. แสดง Success Feedback
        buttonText.value = 'Applied!';
        statusType.value = 'success';
        showToast('บันทึกการแก้ไข Field เรียบร้อยแล้ว', 'success');

    } catch (error) {
        // 4. แสดง Error Feedback
        console.error("Save Field Error:", error.message);
        buttonText.value = 'Failed';
        statusType.value = 'error';
        showToast('ไม่สามารถบันทึกการแก้ไข Field ได้', 'error');
    }

    // 5. ตั้งค่าปุ่มกลับสู่สถานะเดิมหลัง 2 วินาที
    setTimeout(() => {
        buttonText.value = 'Apply Changes';
        statusType.value = '';
    }, 2000);
};

// ***********************************************
// 6. ฟังก์ชันจัดการการลบ Field
// ***********************************************
const handleDelete = () => {
    // ส่ง Event 'delete' ไปยัง Component แม่
    if (confirm('Are you sure you want to delete this field?')) {
        emit('delete', localField.value.name); 
    }
};
</script>