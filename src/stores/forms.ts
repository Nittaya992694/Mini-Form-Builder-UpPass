import { defineStore } from 'pinia';
import { initialSchema, type Field, type FormSchema } from '@/types/formSchema';

export const useFormStore = defineStore('formStore', {
    state: () => ({
        // ใช้ Object เพื่อให้เข้าถึง Field ต่างๆ ได้ง่าย (Key: Field Name)
        items: initialSchema.items as Record<string, Field>,
        
        // ใช้ Array เพื่อเก็บลำดับการแสดงผลของ Field
        itemOrder: Object.keys(initialSchema.items) as string[],
        
        formLabel: initialSchema.label,
    }),
    
    getters: {
        // Getter สำหรับดึง Field ทั้งหมดตามลำดับ
        orderedItems(): Field[] {
            return this.itemOrder
                .map(key => this.items[key])
                .filter(item => item !== undefined); // กรอง Field ที่อาจไม่มี
        },
        
        // Getter สำหรับ Export Schema JSON
        exportSchema(): FormSchema {
            const orderedItems: Record<string, Field> = {};
            this.itemOrder.forEach(key => {
                if (this.items[key]) {
                    orderedItems[key] = this.items[key];
                }
            });

            return {
                name: 'step', // ชื่อ Schema คงที่
                label: this.formLabel,
                items: orderedItems,
            };
        }
    },

    actions: {
        // เพิ่ม Field ใหม่
        addField(newField: Field) {
            this.items[newField.name] = newField;
            this.itemOrder.push(newField.name);
        },

        // ลบ Field
        deleteField(fieldName: string) {
            delete this.items[fieldName];
            this.itemOrder = this.itemOrder.filter(key => key !== fieldName);
        },
        
        // อัปเดต Config ของ Field
        updateFieldConfig(fieldName: string, newConfig: Field) {
            this.items[fieldName] = newConfig;
        },

        // อัปเดตลำดับ Field (ใช้โดย Draggable)
        updateItemOrder(newOrder: string[]) {
            this.itemOrder = newOrder;
        }
    },
});
