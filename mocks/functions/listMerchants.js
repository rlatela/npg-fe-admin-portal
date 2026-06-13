import { createMockStore, listMerchants } from '../service.js';

const store = createMockStore();
console.log(JSON.stringify(listMerchants(store), null, 2));
