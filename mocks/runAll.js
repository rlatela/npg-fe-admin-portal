import {
  createMerchant,
  createMockStore,
  createTerminal,
  deleteTerminal,
  listMerchants,
  listTerminalsByMerchant,
  login,
  updateMerchant,
  updateTerminal,
} from './service.js';

const store = createMockStore();

const auth = login(store, { email: 'admin@acme-store.it', password: 'Password123!' });
const merchant = createMerchant(store, {
  ragioneSociale: 'Demo Commerce S.p.A.',
  partitaIva: '09876543210',
  sitoWeb: 'https://demo-commerce.it',
  adminEmail: 'admin@demo-commerce.it',
  adminPassword: 'Demo123!',
  paymentSystems: ['Carta di credito', 'Paypal'],
});
const updatedMerchant = updateMerchant(store, merchant.id, { stato: 'Attivo' });
const terminal = createTerminal(store, merchant.id, {
  codiceTerminale: 'DEMO-WEB-01',
  nome: 'Checkout principale',
  canale: 'Web',
  paymentSystems: ['Carta di credito'],
});
const terminals = listTerminalsByMerchant(store, merchant.id);
const updatedTerminal = updateTerminal(store, merchant.id, terminal.id, { stato: 'Sospeso' });
const deletedTerminal = deleteTerminal(store, merchant.id, terminal.id);

console.log(
  JSON.stringify(
    {
      auth,
      merchant,
      updatedMerchant,
      merchants: listMerchants(store),
      terminal,
      terminals,
      updatedTerminal,
      deletedTerminal,
    },
    null,
    2,
  ),
);
