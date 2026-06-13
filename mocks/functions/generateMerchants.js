import { generateMockMerchants } from '../data.js';

const merchants = generateMockMerchants(500);

console.log(
  JSON.stringify(
    {
      count: merchants.length,
      first: {
        id: merchants[0].id,
        codiceMerchant: merchants[0].codiceMerchant,
        ragioneSociale: merchants[0].ragioneSociale,
        adminEmail: merchants[0].adminEmail,
      },
      last: {
        id: merchants.at(-1).id,
        codiceMerchant: merchants.at(-1).codiceMerchant,
        ragioneSociale: merchants.at(-1).ragioneSociale,
        adminEmail: merchants.at(-1).adminEmail,
      },
    },
    null,
    2,
  ),
);
