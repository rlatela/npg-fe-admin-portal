import { createMockStore, login } from '../service.js';

const store = createMockStore();
const result = login(store, {
  email: 'admin@acme-store.it',
  password: 'Password123!',
});

console.log(JSON.stringify(result, null, 2));
