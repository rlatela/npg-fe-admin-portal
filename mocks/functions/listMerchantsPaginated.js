import { createMockStore, listMerchantsPaginated } from '../service.js';

const store = createMockStore();
const result = listMerchantsPaginated(store, {
  page: 0,
  q: 'store',
  size: 20,
  sort: 'ragioneSociale,asc',
});

console.log(JSON.stringify(result, null, 2));
