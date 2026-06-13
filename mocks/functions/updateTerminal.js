import { createMockStore, updateTerminal } from '../service.js';

const store = createMockStore();
const result = updateTerminal(store, 'mrc_001', 'trm_001', {
  nome: 'Checkout ecommerce aggiornato',
  stato: 'Attivo',
  paymentSystems: ['Apple Pay', 'Carta di credito'],
});

console.log(JSON.stringify(result, null, 2));
