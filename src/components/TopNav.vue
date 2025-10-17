<template>
  <nav class="bg-white shadow px-4 py-3 flex items-center justify-between">
    <div class="flex items-center space-x-3">
      <h1 class="text-lg font-semibold">{{ title }}</h1>
    </div>
    <div class="flex items-center space-x-2">
      <button @click="go('/')"
        class="text-sm px-3 py-1 rounded hover:bg-gray-100">Home</button>
      <button @click="go('/builder')"
        class="text-sm px-3 py-1 rounded hover:bg-gray-100">Builder</button>
      <button @click="go('/form/sample')"
        class="text-sm px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700">Example Form</button>
    </div>
  </nav>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router';
const props = defineProps<{ title: string }>();
const router = useRouter();
function go(path: string) {
  router.push(path);
}
</script>

<style scoped></style>
