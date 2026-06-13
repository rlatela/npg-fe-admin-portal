import { createMockStore, listTerminalsByMerchant } from '../service.js';

const store = createMockStore();
console.log(JSON.stringify(listTerminalsByMerchant(store, 'mrc_001'), null, 2));
