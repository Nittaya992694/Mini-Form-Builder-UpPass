import { computed } from 'vue';
import type { Field } from '@/types/formSchema'; // แก้ import เป็น Field
import { evaluateVisibility } from '@/utils/validation';

export function useVisibility(
  formState: Record<string, any>,
  fields: Field[]
) {
  const map = computed(() => {
    const res: Record<string, boolean> = {};
    for (const f of fields) {
      // ใช้ f.name แทน f.id
      res[f.name] = evaluateVisibility(formState, f);
    }
    return res;
  });

  return map;
}
