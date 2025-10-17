import axios from 'axios';
import type { ApiResponse, FormSchema } from '@/types';

const baseURL = (import.meta.env.VITE_API_BASE_URL as string) || '/api';

const client = axios.create({
  baseURL,
  headers: {
    'x-runtime-fetch': '1'
  },
  timeout: 5000
});

export default {
  async getSchema(id: string): Promise<ApiResponse<{ payload: string }>> {
    try {
      const res = await client.get(`/schema/${encodeURIComponent(id)}`);
      return res.data as ApiResponse<{ payload: string }>;
    } catch (e: any) {
      return { success: false, error: e.message || 'Failed to fetch schema' };
    }
  },

  async submitForm(
    schemaId: string,
    payload: Record<string, any>
  ): Promise<ApiResponse<{ savedId: string }>> {
    try {
      const res = await client.post('/submit', { schemaId, payload });
      return res.data as ApiResponse<{ savedId: string }>;
    } catch (e: any) {
      return { success: false, error: e.message || 'Submit failed' };
    }
  },

  async saveSchema(schema: FormSchema): Promise<ApiResponse<{ id: string }>> {
    try {
      const res = await client.post('/schema', { schema });
      return res.data as ApiResponse<{ id: string }>;
    } catch (e: any) {
      return { success: false, error: e.message || 'Save schema failed' };
    }
  },

  async exportSchema(id: string): Promise<ApiResponse<FormSchema>> {
    try {
      const res = await client.get(`/schema/${encodeURIComponent(id)}/export`);
      return { success: true, data: res.data as FormSchema };
    } catch (e: any) {
      return { success: false, error: e.message || 'Export failed' };
    }
  }
};
