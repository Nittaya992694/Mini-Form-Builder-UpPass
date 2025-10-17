import type { Field } from '@/types/formSchema';

export function validateFieldValue(
  value: any,
  field: Field
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Rule: required
  if (field.rule === 'required') {
    if (
      value === undefined ||
      value === null ||
      (typeof value === 'string' && value.trim() === '') ||
      (typeof value === 'number' && isNaN(value))
    ) {
      errors.push(`${field.display.label} ต้องกรอก`);
      return { valid: false, errors };
    }
  }

  // Number constraints
  if (field.type === 'Number' && field.value_constraints && value != null) {
    const num = Number(value);
    const { maximum, allow_decimal } = field.value_constraints;

    if (isNaN(num)) {
      errors.push('ต้องเป็นตัวเลขเท่านั้น');
    } else {
      if (maximum !== undefined && num > maximum) {
        errors.push(`ต้องไม่เกิน ${maximum}`);
      }
      if (allow_decimal === 0 && num % 1 !== 0) {
        errors.push('ไม่อนุญาตให้มีทศนิยม');
      }
    }
  }

  // Select/Radio validation
  if ((field.type === 'Radio' || field.type === 'Select') && field.enum) {
    if (
      value !== undefined &&
      value !== null &&
      !field.enum.some((o) => String(o.value) === String(value))
    ) {
      errors.push('ค่าที่เลือกไม่ถูกต้อง');
    }
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Evaluate visibility of a field based on its "visible" config
 */
export function evaluateVisibility(
  formState: Record<string, any>,
  field: Field
): boolean {
  if (!field.visible) return true;

  return Object.entries(field.visible).every(([dependField, condition]) => {
    const [rule, expectedValue] = condition.split('|is:');
    const dependentValue = formState[dependField];

    if (rule === 'required') {
      return String(dependentValue) === expectedValue;
    }
    return true;
  });
}
