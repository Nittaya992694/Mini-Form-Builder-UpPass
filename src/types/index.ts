// src/types/index.ts

export interface ValidationRule {
  required?: boolean;
  min?: number;
  max?: number;
  pattern?: string;
}

export type VisibilityOperator = 'equals' | 'notEquals' | 'in';

export interface VisibilityCondition {
  fieldId: string;
  operator: VisibilityOperator;
  value: string | number | Array<string | number>;
}

export interface FieldOption {
  label: string;
  value: string | number;
}

// Field type สำหรับ Renderer
export interface Field {
  key?: string; // สำหรับ v-for
  name: string;
  type: 'Text' | 'Number' | 'Radio';
  display?: {
    label?: string;
    placeholder?: string;
  };
  rule?: string;
  props?: Record<string, any>;
  prefill?: { value: any };
  enum?: FieldOption[];
  value_constraints?: {
    maximum?: number;
    allow_decimal?: 0 | 1;
  };
  visible?: Record<string, string>; // key = depend field, value = "required|is:value"
  builder?: { type: string };
  layout?: string;
}

// Schema type สำหรับ Renderer
export interface FormSchema {
  id: string;
  name: string;
  label: string;
  items: Record<string, Field>; // object style
  [key: string]: any; // สำหรับ field นอก items เช่น days
}

// สำหรับ API response (optional)
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
