<template>
  <div>
    <h2 class="text-2xl font-semibold mb-4">Welcome</h2>
    <p class="mb-4">Quick actions</p>
    <div class="space-x-2 mb-6">
      <router-link to="/form/sample" class="px-4 py-2 bg-blue-600 text-white rounded">Open sample form</router-link>
      <router-link to="/builder" class="px-4 py-2 bg-gray-200 rounded">Open builder</router-link>
    </div>

    <section>
      <h3 class="text-lg font-medium mb-2">Saved schemas</h3>
      <ul class="space-y-2">
        <li v-for="(s, id) in schemas" :key="id" class="bg-white p-3 rounded shadow-sm flex justify-between items-center">
          <div>
            <div class="font-medium">{{ s.title }}</div>
            <div class="text-sm text-gray-500">{{ s.description }}</div>
          </div>
          <div class="space-x-2">
            <router-link :to="`/form/${id}`" class="text-sm px-3 py-1 bg-blue-600 text-white rounded">Open</router-link>
            <router-link to="/builder" class="text-sm px-3 py-1 bg-gray-100 rounded">Edit</router-link>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { computed, onMounted } from 'vue';
import { useFormsStore } from '@/stores/forms';
import sample from '@/schemas/sample-form.json';

const store = useFormsStore();

// preload sample if not present
onMounted(() => {
  if (!store.schemas['sample']) {
    store.schemas['sample'] = sample as any;
  }
});

const schemas = computed(() => store.schemas);
</script>

<style scoped></style>
