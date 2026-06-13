export const paymentSystems = ['Apple Pay', 'Google Pay', 'Carta di credito', 'Paypal'];

const names = ['Acme', 'Nexi', 'Athena', 'Helios', 'Orion', 'Pegaso', 'Vesuvio', 'Adria'];
const sectors = ['Store', 'Fashion', 'Travel', 'Food', 'Market', 'Pharma', 'Books', 'Sport'];
const cities = ['ATHINA', 'MILANO', 'ROMA', 'NAPOLI', 'TORINO', 'BOLOGNA', 'FIRENZE', 'BARI'];
const countries = ['GREECE', 'ITALY', 'FRANCE', 'GERMANY', 'SPAIN', 'PORTUGAL'];
const statuses = ['Attivo', 'Attivo', 'Attivo', 'Sospeso', 'Disattivato'];
const paymentSets = [
  ['Carta di credito'],
  ['Apple Pay', 'Carta di credito'],
  ['Google Pay', 'Carta di credito'],
  ['Paypal', 'Carta di credito'],
  ['Apple Pay', 'Google Pay', 'Carta di credito', 'Paypal'],
];

const primaryMerchant = {
  id: 'mrc_001',
  ragioneSociale: 'Acme Store S.r.l.',
  merchantBusinessName: 'ACME STORE REGRESSION',
  partitaIva: '12345678901',
  codiceMerchant: '0001112220',
  amexId: '8392158838',
  codiceNazione: 'GREECE',
  merchantIndustryCategory: '5139',
  checkoutBackgroundColor: 'Bianca',
  dataCreazione: '2023-12-15T14:23',
  acquirerId: '07080',
  town: 'ATHINA',
  street: 'ERMOU 2',
  zipCode: '10563',
  googleMerchantName: 'ACME STORE REGRESSION',
  appleStoreName: 'ACME STORE REGRESSION',
  communicationLanguage: 'ENG',
  sitoWeb: 'https://shop.acme-store.it',
  stato: 'Attivo',
  adminEmail: 'admin@acme-store.it',
  adminPassword: 'Password123!',
  paymentSystems: ['Apple Pay', 'Google Pay', 'Carta di credito'],
  terminali: [
    {
      id: 'trm_001',
      codiceTerminale: 'ACME-WEB-01',
      nome: 'Checkout ecommerce',
      canale: 'Web',
      stato: 'Attivo',
      paymentSystems: ['Apple Pay', 'Google Pay', 'Carta di credito'],
    },
    {
      id: 'trm_002',
      codiceTerminale: 'ACME-MOB-01',
      nome: 'App mobile',
      canale: 'Mobile app',
      stato: 'Sospeso',
      paymentSystems: ['Carta di credito', 'Paypal'],
    },
  ],
};

function createDemoMerchant(index) {
  const number = String(index).padStart(3, '0');
  const name = `${names[index % names.length]} ${sectors[index % sectors.length]} ${number}`;
  const paymentSet = paymentSets[index % paymentSets.length];

  return {
    id: `mrc_${number}`,
    ragioneSociale: `${name} S.r.l.`,
    merchantBusinessName: `${name} Regression`,
    partitaIva: String(10000000000 + index).slice(0, 11),
    codiceMerchant: `MRC-${number}`,
    amexId: String(8300000000 + index),
    codiceNazione: countries[index % countries.length],
    merchantIndustryCategory: String(5100 + (index % 80)),
    checkoutBackgroundColor: 'Bianca',
    dataCreazione: `2026-06-${String((index % 28) + 1).padStart(2, '0')}T${String(index % 24).padStart(2, '0')}:15`,
    liabilityShift: index % 2 === 0,
    s2sBlacklisted: index % 31 === 0,
    codiceCategoria: String(5000 + (index % 400)),
    pagoBancomatWebId: `PBW-${number}`,
    acquirerId: String(7000 + (index % 900)).padStart(5, '0'),
    town: cities[index % cities.length],
    street: `Via Demo ${index}`,
    zipCode: String(10000 + (index % 89999)),
    googleMerchantName: `${name} Google`,
    appleStoreName: `${name} Apple`,
    communicationLanguage: index % 3 === 0 ? 'ITA' : 'ENG',
    sitoWeb: `https://merchant-${number}.example.it`,
    stato: statuses[index % statuses.length],
    adminEmail: `admin${number}@merchant-demo.it`,
    adminPassword: 'Password123!',
    paymentSystems: paymentSet,
    terminali: Array.from({ length: (index % 4) + 1 }, (_, terminalIndex) => ({
      id: `trm_${number}_${terminalIndex + 1}`,
      codiceTerminale: `MRC-${number}-T${terminalIndex + 1}`,
      nome: `Terminale ${terminalIndex + 1}`,
      canale: ['Web', 'Mobile app', 'Marketplace', 'Link payment'][terminalIndex % 4],
      stato: terminalIndex === 3 ? 'Sospeso' : 'Attivo',
      paymentSystems: paymentSet,
    })),
  };
}

export function generateMockMerchants(count = 500) {
  return [primaryMerchant, ...Array.from({ length: count - 1 }, (_, index) => createDemoMerchant(index + 2))];
}

export const merchants = generateMockMerchants();
