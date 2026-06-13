import { createMockStore, updateMerchant } from '../service.js';

const store = createMockStore();
const result = updateMerchant(store, 'mrc_001', {
  stato: 'Sospeso',
  paymentSystems: ['Carta di credito', 'Paypal'],
});

console.log(JSON.stringify(result, null, 2));
