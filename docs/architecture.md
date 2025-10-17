# Architecture Overview

- Entry: src/main.ts -> mounts App.vue
- Routing: src/router/index.ts (Home, FormRenderer, Builder)
- State: Pinia store at src/stores/forms.ts
- API: src/services/api.ts (axios), mock server at server/mock-api.js
- Types: src/types/index.ts - single source of truth for schema
- Validation & visibility: src/utils/validation.ts used both client and server
- Obfuscation: src/utils/obfuscate.ts (client) and inline logic in mock-api.js (server)
- Components:
  - Form Renderer (src/components/form/*)
  - Builder (src/components/Builder/*)
  - Shared UI (TopNav, ToastContainer, ConfirmModal)
- Build: Vite with manualChunks and tailwind integration
