import { createMerchant, createMockStore } from '../service.js';

const store = createMockStore();
const result = createMerchant(store, {
  ragioneSociale: 'Northwind Shop S.r.l.',
  partitaIva: '11223344556',
  codiceMerchant: 'NORTH-001',
  sitoWeb: 'https://shop.northwind.it',
  stato: 'Attivo',
  adminEmail: 'admin@northwind.it',
  adminPassword: 'Northwind123!',
  paymentSystems: ['Apple Pay', 'Google Pay', 'Carta di credito', 'Paypal'],
});

console.log(JSON.stringify(result, null, 2));
