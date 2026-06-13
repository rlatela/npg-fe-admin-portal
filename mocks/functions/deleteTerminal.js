import { createMockStore, deleteTerminal } from '../service.js';

const store = createMockStore();
const result = deleteTerminal(store, 'mrc_001', 'trm_002');

console.log(JSON.stringify(result, null, 2));
