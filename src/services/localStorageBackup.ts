import type { FormSchema } from '@/types';

const PREFIX = 'uppass:draft:';

export function saveDraftToLocal(schemaId: string, draft: FormSchema) {
  try {
    localStorage.setItem(PREFIX + schemaId, JSON.stringify(draft));
  } catch {
    // ignore
  }
}

export function loadDraft(schemaId: string): FormSchema | null {
  try {
    const raw = localStorage.getItem(PREFIX + schemaId);
    if (!raw) return null;
    return JSON.parse(raw) as FormSchema;
  } catch {
    return null;
  }
}
