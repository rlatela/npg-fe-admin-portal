import { createMockStore, createTerminal } from '../service.js';

const store = createMockStore();
const result = createTerminal(store, 'mrc_001', {
  codiceTerminale: 'ACME-LINK-01',
  nome: 'Payment link',
  canale: 'Link payment',
  stato: 'Attivo',
  paymentSystems: ['Carta di credito'],
});

console.log(JSON.stringify(result, null, 2));
