// src/hooks/useFormSubmission.ts
import { ref } from 'vue'

export function useFormSubmission() {
  const loading = ref(false)
  const success = ref(false)
  const error = ref<string | null>(null)

  const submit = async (formData: Record<string, any>) => {
    loading.value = true
    error.value = null
    success.value = false

    try {
      console.log("📦 Submitting form (mock):", formData)
      // จำลอง network delay
      await new Promise(resolve => setTimeout(resolve, 800))

      // จำลอง response success
      success.value = true
      return { success: true, message: "Form submitted successfully (mock)" }
    } catch (err: any) {
      console.error("❌ Submission failed:", err)
      error.value = "Submission failed"
      throw err
    } finally {
      loading.value = false
    }
  }

  return { submit, loading, success, error }
}
