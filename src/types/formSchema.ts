export type FieldType = 'Text' | 'Number' | 'Radio' | 'Select' | 'Date';

export type EnumOption = {
  label: string;
  value: string | number;
};

export type DisplayConfig = {
  label: string;
  placeholder?: string;
  options?: EnumOption[];
};

export type ValueConstraints = {
  minimum?: number;
  maximum?: number;
  allow_decimal?: 0 | 1;
};

export type Field = {
  name: string;
  type: FieldType;
  display: DisplayConfig;
  rule: 'required' | 'optional';
  props?: Record<string, any>;
  enum?: EnumOption[];
  value_constraints?: ValueConstraints;
  visible?: Record<string, string>;
  builder: { type: 'simple_input' | 'simple_choice' | 'date' };
  prefill?: { value: any };
};

export type FormSchema = {
  name: string;
  label: string;
  items: Record<string, Field>;
};

export const initialSchema: FormSchema = {
  name: 'step',
  label: 'ใบลา',
  items: {
    full_name: {
      name: 'full_name',
      display: { label: 'ชื่อ', placeholder: 'กรุณากรอกชื่อ-นามสกุล' },
      rule: 'required',
      props: { maxlength: 280 },
      builder: { type: 'simple_input' },
      type: 'Text',
      prefill: { value: '' }
    },
    duration: {
      name: 'duration',
      display: {
        label: 'ลาทำไม',
        options: [
          { label: 'ครึ่งวัน', value: 'half' },
          { label: 'เต็มวัน', value: 'full' }
        ]
      },
      enum: [
        { label: 'ครึ่งวัน', value: 'half' },
        { label: 'เต็มวัน', value: 'full' }
      ],
      rule: 'required',
      builder: { type: 'simple_choice' },
      type: 'Radio',
      prefill: { value: 'half' }
    },
    days: {
      name: 'days',
      display: { label: 'ลากี่วัน', placeholder: 'จำนวนวันลา' },
      rule: 'optional',
      value_constraints: { minimum: 1, maximum: 1000000, allow_decimal: 0 },
      visible: { duration: 'required|is:full' },
      builder: { type: 'simple_input' },
      type: 'Number',
      prefill: { value: 1 }
    },
    leave_date: {
      name: 'leave_date',
      display: { label: 'เลือกวันที่ลา', placeholder: 'เลือกวันที่' },
      rule: 'optional',
      builder: { type: 'date' },
      type: 'Date',
      prefill: { value: '' }
    }
  }
};
