import { merchants, paymentSystems } from './data.js';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function makeId(prefix, collection) {
  return `${prefix}_${String(collection.length + 1).padStart(3, '0')}`;
}

function requireMerchant(store, merchantId) {
  const merchant = store.find((item) => item.id === merchantId);
  if (!merchant) {
    throw new Error(`Merchant non trovato: ${merchantId}`);
  }
  return merchant;
}

function validatePaymentSystems(systems, availableSystems = paymentSystems) {
  if (!Array.isArray(systems) || systems.length === 0) {
    throw new Error('Selezionare almeno un sistema di pagamento');
  }

  const invalid = systems.filter((system) => !availableSystems.includes(system));
  if (invalid.length) {
    throw new Error(`Sistemi non validi: ${invalid.join(', ')}`);
  }
}

export function createMockStore() {
  return clone(merchants);
}

export function login(store, credentials) {
  const merchant = store.find(
    (item) =>
      item.adminEmail.toLowerCase() === credentials.email.toLowerCase() &&
      item.adminPassword === credentials.password,
  );

  if (!merchant) {
    return { ok: false, error: 'Email o password non valide' };
  }

  return {
    ok: true,
    session: {
      merchantId: merchant.id,
      email: merchant.adminEmail,
      ragioneSociale: merchant.ragioneSociale,
    },
  };
}

export function listMerchants(store) {
  return store.map(({ adminPassword, ...merchant }) => ({
    ...merchant,
    terminali: merchant.terminali.length,
  }));
}

function merchantMatchesQuery(merchant, query) {
  if (!query) {
    return true;
  }

  const needle = query.toLowerCase();
  return [
    merchant.ragioneSociale,
    merchant.partitaIva,
    merchant.codiceMerchant,
    merchant.sitoWeb,
    merchant.stato,
    merchant.adminEmail,
    merchant.amexId,
    merchant.codiceNazione,
    merchant.holdingId,
    merchant.merchantBusinessName,
    merchant.merchantIndustryCategory,
    merchant.codiceCategoria,
    merchant.pagoBancomatWebId,
    merchant.acquirerId,
    merchant.town,
    merchant.street,
    merchant.zipCode,
    merchant.googleMerchantName,
    merchant.appleStoreName,
    merchant.amazonClientId,
    merchant.amazonSellerId,
    (merchant.paymentSystems || []).join(' '),
    String(merchant.terminali.length),
  ].some((value) => String(value ?? '').toLowerCase().includes(needle));
}

function getMerchantSortValue(merchant, field) {
  if (field === 'terminali') {
    return merchant.terminali.length;
  }

  return merchant[field] ?? '';
}

export function listMerchantsPaginated(store, params = {}) {
  const page = Math.max(0, Number(params.page ?? 0));
  const size = Math.min(100, Math.max(1, Number(params.size ?? 20)));
  const sort = params.sort || 'ragioneSociale,asc';
  const q = params.q || '';
  const [field, direction = 'asc'] = sort.split(',');

  const filtered = store.filter((merchant) => merchantMatchesQuery(merchant, q));
  const sorted = [...filtered].sort((left, right) => {
    const leftValue = getMerchantSortValue(left, field);
    const rightValue = getMerchantSortValue(right, field);

    if (typeof leftValue === 'number' && typeof rightValue === 'number') {
      return direction === 'asc' ? leftValue - rightValue : rightValue - leftValue;
    }

    const result = String(leftValue).localeCompare(String(rightValue), 'it', {
      numeric: true,
      sensitivity: 'base',
    });
    return direction === 'asc' ? result : -result;
  });

  const totalElements = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalElements / size));
  const normalizedPage = Math.min(page, totalPages - 1);
  const start = normalizedPage * size;

  return {
    content: listMerchants(sorted.slice(start, start + size)),
    page: normalizedPage,
    q,
    size,
    sort,
    totalElements,
    totalPages,
  };
}

export function createMerchant(store, input) {
  validatePaymentSystems(input.paymentSystems);

  if (store.some((merchant) => merchant.adminEmail.toLowerCase() === input.adminEmail.toLowerCase())) {
    throw new Error('Email amministratore gia associata a un merchant');
  }

  const merchant = {
    id: makeId('mrc', store),
    ragioneSociale: input.ragioneSociale,
    partitaIva: input.partitaIva,
    codiceMerchant: input.codiceMerchant || `MRC-${String(store.length + 1).padStart(3, '0')}`,
    sitoWeb: input.sitoWeb,
    stato: input.stato || 'Attivo',
    adminEmail: input.adminEmail,
    adminPassword: input.adminPassword,
    paymentSystems: input.paymentSystems,
    terminali: [],
  };

  store.push(merchant);
  return clone(merchant);
}

export function updateMerchant(store, merchantId, patch) {
  const merchant = requireMerchant(store, merchantId);

  if (patch.paymentSystems) {
    validatePaymentSystems(patch.paymentSystems);
  }

  Object.assign(merchant, patch);
  return clone(merchant);
}

export function listTerminalsByMerchant(store, merchantId) {
  return clone(requireMerchant(store, merchantId).terminali);
}

export function createTerminal(store, merchantId, input) {
  const merchant = requireMerchant(store, merchantId);
  validatePaymentSystems(input.paymentSystems, merchant.paymentSystems);

  const terminal = {
    id: makeId('trm', merchant.terminali),
    codiceTerminale: input.codiceTerminale,
    nome: input.nome,
    canale: input.canale || 'Web',
    stato: input.stato || 'Attivo',
    paymentSystems: input.paymentSystems,
  };

  merchant.terminali.push(terminal);
  return clone(terminal);
}

export function updateTerminal(store, merchantId, terminalId, patch) {
  const merchant = requireMerchant(store, merchantId);
  const terminal = merchant.terminali.find((item) => item.id === terminalId);

  if (!terminal) {
    throw new Error(`Terminale non trovato: ${terminalId}`);
  }

  if (patch.paymentSystems) {
    validatePaymentSystems(patch.paymentSystems, merchant.paymentSystems);
  }

  Object.assign(terminal, patch);
  return clone(terminal);
}

export function deleteTerminal(store, merchantId, terminalId) {
  const merchant = requireMerchant(store, merchantId);
  const initialLength = merchant.terminali.length;
  merchant.terminali = merchant.terminali.filter((terminal) => terminal.id !== terminalId);

  return {
    deleted: merchant.terminali.length < initialLength,
    terminalId,
    remaining: merchant.terminali.length,
  };
}
