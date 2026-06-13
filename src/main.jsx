import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Building2,
  ChevronDown,
  CreditCard,
  List,
  LogOut,
  MonitorSmartphone,
  Plus,
  Save,
  Search,
  ShieldCheck,
  Smartphone,
  Store,
  Trash2,
  UserRound,
} from 'lucide-react';
import './styles.css';

const paymentSystems = ['Apple Pay', 'Google Pay', 'Carta di credito', 'Paypal'];
const transactionTypes = ['PREAUTH', 'PAY', 'AUTH', 'VOID', 'CANCEL', 'REFUND', 'CONFIRM'];

const merchantDefaults = {
  codiceMerchant: '',
  amexId: '',
  ragioneSociale: '',
  codiceNazione: 'ITALY',
  adminEmail: '',
  holdingId: '',
  merchantBusinessName: '',
  partitaIva: '',
  merchantIndustryCategory: '',
  checkoutBackgroundColor: 'Bianca',
  dataCreazione: '',
  liabilityShift: false,
  s2sBlacklisted: false,
  codiceCategoria: '',
  pagoBancomatWebId: '',
  acquirerId: '',
  alipayPartnerId: '',
  alipayPartnerKey: '',
  jiffyTag: '',
  town: '',
  street: '',
  zipCode: '',
  region: '',
  googleMerchantName: '',
  googleMerchantDomain: '',
  appleStoreName: '',
  appleMerchantDomain: '',
  appleMerchantDomainFile: '',
  appleS2SEnabled: false,
  appleS2STosAccepted: false,
  s2sP12Password: '',
  certificateExpiration: '',
  certificateFileName: '',
  mitEnabled: false,
  recurringMaxCard: '30',
  recurringMaxPaypal: '30',
  recurringMinAmount: '0',
  recurringMaxAmount: '10000',
  recurringMonthlyMaxCard: '100000',
  retryCount: '3',
  retryInterval: '10',
  cancelInstallmentOnFailure: false,
  recurringPaymentGroup: '',
  recurringAmazonPay: false,
  recurringPaypal: true,
  amazonTosAccepted: false,
  communicationLanguage: 'ENG',
  sricispaId: '',
  amazonClientId: '',
  amazonSellerId: '',
  amazonMwsAuthToken: '',
  amazonCaptureType: 'Capture later',
  sitoWeb: '',
  stato: 'Attivo',
  paymentSystems: ['Carta di credito'],
};

const demoNames = ['Acme', 'Nexi', 'Athena', 'Helios', 'Orion', 'Pegaso', 'Vesuvio', 'Adria'];
const demoSectors = ['Store', 'Fashion', 'Travel', 'Food', 'Market', 'Pharma', 'Books', 'Sport'];
const demoCities = ['ATHINA', 'MILANO', 'ROMA', 'NAPOLI', 'TORINO', 'BOLOGNA', 'FIRENZE', 'BARI'];
const demoCountries = ['GREECE', 'ITALY', 'FRANCE', 'GERMANY', 'SPAIN', 'PORTUGAL'];
const demoStatuses = ['Attivo', 'Attivo', 'Attivo', 'Sospeso', 'Disattivato'];
const demoPaymentSets = [
  ['Carta di credito'],
  ['Apple Pay', 'Carta di credito'],
  ['Google Pay', 'Carta di credito'],
  ['Paypal', 'Carta di credito'],
  ['Apple Pay', 'Google Pay', 'Carta di credito', 'Paypal'],
];

const primaryMerchant = {
  ...merchantDefaults,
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
  const name = `${demoNames[index % demoNames.length]} ${demoSectors[index % demoSectors.length]} ${number}`;
  const city = demoCities[index % demoCities.length];
  const paymentSet = demoPaymentSets[index % demoPaymentSets.length];

  return {
    ...merchantDefaults,
    id: `mrc_${number}`,
    ragioneSociale: `${name} S.r.l.`,
    merchantBusinessName: `${name} Regression`,
    partitaIva: String(10000000000 + index).slice(0, 11),
    codiceMerchant: `MRC-${number}`,
    amexId: String(8300000000 + index),
    codiceNazione: demoCountries[index % demoCountries.length],
    merchantIndustryCategory: String(5100 + (index % 80)),
    dataCreazione: `2026-06-${String((index % 28) + 1).padStart(2, '0')}T${String(index % 24).padStart(2, '0')}:15`,
    acquirerId: String(7000 + (index % 900)).padStart(5, '0'),
    town: city,
    street: `Via Demo ${index}`,
    zipCode: String(10000 + (index % 89999)),
    googleMerchantName: `${name} Google`,
    appleStoreName: `${name} Apple`,
    communicationLanguage: index % 3 === 0 ? 'ITA' : 'ENG',
    sitoWeb: `https://merchant-${number}.example.it`,
    stato: demoStatuses[index % demoStatuses.length],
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

function generateDemoMerchants(count = 500) {
  return [primaryMerchant, ...Array.from({ length: count - 1 }, (_, index) => createDemoMerchant(index + 2))];
}

const seedMerchants = generateDemoMerchants();

const seedOrders = [
  {
    id: 'ord_001',
    merchantId: 'mrc_001',
    orderCode: 'ORD-2026-0001',
    customer: 'Mario Rossi',
    email: 'mario.rossi@example.it',
    amount: 129.9,
    currency: 'EUR',
    status: 'Autorizzato',
    createdAt: '2026-06-13T09:24:00',
    terminalCode: 'ACME-WEB-01',
    transactions: [
      {
        id: 'trx_001',
        type: 'PREAUTH',
        amount: 129.9,
        status: 'Eseguita',
        paymentSystem: 'Carta di credito',
        authorizationCode: 'A78421',
        createdAt: '2026-06-13T09:25:00',
      },
      {
        id: 'trx_002',
        type: 'CONFIRM',
        amount: 129.9,
        status: 'Eseguita',
        paymentSystem: 'Carta di credito',
        authorizationCode: 'C44710',
        createdAt: '2026-06-13T09:31:00',
      },
    ],
  },
  {
    id: 'ord_002',
    merchantId: 'mrc_001',
    orderCode: 'ORD-2026-0002',
    customer: 'Giulia Bianchi',
    email: 'giulia.bianchi@example.it',
    amount: 79,
    currency: 'EUR',
    status: 'Rimborsato',
    createdAt: '2026-06-13T10:02:00',
    terminalCode: 'ACME-MOB-01',
    transactions: [
      {
        id: 'trx_003',
        type: 'PAY',
        amount: 79,
        status: 'Eseguita',
        paymentSystem: 'Apple Pay',
        authorizationCode: 'P92411',
        createdAt: '2026-06-13T10:03:00',
      },
      {
        id: 'trx_004',
        type: 'REFUND',
        amount: 79,
        status: 'Eseguita',
        paymentSystem: 'Apple Pay',
        authorizationCode: 'R11209',
        createdAt: '2026-06-13T12:44:00',
      },
    ],
  },
  {
    id: 'ord_003',
    merchantId: 'mrc_001',
    orderCode: 'ORD-2026-0003',
    customer: 'Luca Verdi',
    email: 'luca.verdi@example.it',
    amount: 46.5,
    currency: 'EUR',
    status: 'Annullato',
    createdAt: '2026-06-13T11:18:00',
    terminalCode: 'ACME-WEB-01',
    transactions: [
      {
        id: 'trx_005',
        type: 'AUTH',
        amount: 46.5,
        status: 'Eseguita',
        paymentSystem: 'Google Pay',
        authorizationCode: 'G33180',
        createdAt: '2026-06-13T11:19:00',
      },
      {
        id: 'trx_006',
        type: 'VOID',
        amount: 46.5,
        status: 'Eseguita',
        paymentSystem: 'Google Pay',
        authorizationCode: 'V67840',
        createdAt: '2026-06-13T11:23:00',
      },
      {
        id: 'trx_007',
        type: 'CANCEL',
        amount: 46.5,
        status: 'Eseguita',
        paymentSystem: 'Google Pay',
        authorizationCode: 'N56277',
        createdAt: '2026-06-13T11:24:00',
      },
    ],
  },
];

const emptyMerchant = {
  ...merchantDefaults,
  adminPassword: '',
};

const emptyTerminal = {
  codiceTerminale: '',
  nome: '',
  canale: 'Web',
  stato: 'Attivo',
  paymentSystems: ['Carta di credito'],
};

function createId(prefix) {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}`;
}

function loadMerchants() {
  const stored = localStorage.getItem('pg_merchants');
  if (!stored) {
    return seedMerchants;
  }

  const savedMerchants = JSON.parse(stored);
  const savedIds = new Set(savedMerchants.map((merchant) => merchant.id));
  const missingDemoMerchants = seedMerchants.filter((merchant) => !savedIds.has(merchant.id));
  return [...savedMerchants, ...missingDemoMerchants];
}

function loadOrders() {
  const stored = localStorage.getItem('pg_orders');
  return stored ? JSON.parse(stored) : seedOrders;
}

function formatMoney(amount, currency) {
  return new Intl.NumberFormat('it-IT', { currency, style: 'currency' }).format(amount);
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat('it-IT', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(value));
}

function getMerchantSortValue(merchant, field) {
  if (field === 'terminali') {
    return merchant.terminali.length;
  }

  return merchant[field] ?? '';
}

function App() {
  const [merchants, setMerchants] = React.useState(loadMerchants);
  const [orders, setOrders] = React.useState(loadOrders);
  const [session, setSession] = React.useState(() => {
    const stored = localStorage.getItem('pg_session');
    return stored ? JSON.parse(stored) : null;
  });
  const [login, setLogin] = React.useState({ email: 'admin@acme-store.it', password: 'Password123!' });
  const [loginError, setLoginError] = React.useState('');
  const [merchantDraft, setMerchantDraft] = React.useState(emptyMerchant);
  const [terminalDraft, setTerminalDraft] = React.useState(emptyTerminal);
  const [merchantQuery, setMerchantQuery] = React.useState('');
  const [terminalQuery, setTerminalQuery] = React.useState('');
  const [orderQuery, setOrderQuery] = React.useState('');
  const [transactionQuery, setTransactionQuery] = React.useState('');
  const [merchantPage, setMerchantPage] = React.useState(0);
  const [merchantSize, setMerchantSize] = React.useState(20);
  const [merchantSort, setMerchantSort] = React.useState('ragioneSociale,asc');
  const [selectedMerchantId, setSelectedMerchantId] = React.useState(null);
  const [selectedTerminalId, setSelectedTerminalId] = React.useState(null);
  const [selectedOrderId, setSelectedOrderId] = React.useState(null);
  const [selectedTransactionId, setSelectedTransactionId] = React.useState(null);
  const [activeView, setActiveView] = React.useState('merchant-list');

  React.useEffect(() => {
    localStorage.setItem('pg_merchants', JSON.stringify(merchants));
  }, [merchants]);

  React.useEffect(() => {
    localStorage.setItem('pg_orders', JSON.stringify(orders));
  }, [orders]);

  React.useEffect(() => {
    if (session) {
      localStorage.setItem('pg_session', JSON.stringify(session));
    } else {
      localStorage.removeItem('pg_session');
    }
  }, [session]);

  React.useEffect(() => {
    setMerchantPage(0);
  }, [merchantQuery, merchantSize, merchantSort]);

  const currentMerchant = merchants.find((merchant) => merchant.id === session?.merchantId);
  const selectedMerchant = merchants.find((merchant) => merchant.id === selectedMerchantId) || null;
  const filteredMerchants = merchants.filter((merchant) => {
    const needle = merchantQuery.toLowerCase();
    if (!needle) {
      return true;
    }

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
  });
  const [merchantSortField, merchantSortDirection] = merchantSort.split(',');
  const sortedMerchants = [...filteredMerchants].sort((left, right) => {
    const leftValue = getMerchantSortValue(left, merchantSortField);
    const rightValue = getMerchantSortValue(right, merchantSortField);

    if (typeof leftValue === 'number' && typeof rightValue === 'number') {
      return merchantSortDirection === 'asc' ? leftValue - rightValue : rightValue - leftValue;
    }

    const result = String(leftValue).localeCompare(String(rightValue), 'it', {
      numeric: true,
      sensitivity: 'base',
    });
    return merchantSortDirection === 'asc' ? result : -result;
  });
  const merchantTotalPages = Math.max(1, Math.ceil(sortedMerchants.length / merchantSize));
  const normalizedMerchantPage = Math.min(merchantPage, merchantTotalPages - 1);
  const merchantPageStart = normalizedMerchantPage * merchantSize;
  const merchantPageRows = sortedMerchants.slice(merchantPageStart, merchantPageStart + merchantSize);
  const merchantServerParams = {
    page: normalizedMerchantPage,
    q: merchantQuery,
    size: merchantSize,
    sort: merchantSort,
  };
  const filteredTerminals = (currentMerchant?.terminali || []).filter((terminal) => {
    const needle = terminalQuery.toLowerCase();
    if (!needle) {
      return true;
    }

    return [
      terminal.nome,
      terminal.codiceTerminale,
      terminal.canale,
      terminal.stato,
      terminal.paymentSystems.join(' '),
    ].some((value) => value.toLowerCase().includes(needle));
  });
  const selectedTerminal =
    currentMerchant?.terminali.find((terminal) => terminal.id === selectedTerminalId) || null;
  const currentMerchantOrders = orders.filter((order) => order.merchantId === currentMerchant?.id);
  const filteredOrders = currentMerchantOrders.filter((order) => {
    const needle = orderQuery.toLowerCase();
    if (!needle) {
      return true;
    }

    return [
      order.orderCode,
      order.customer,
      order.email,
      order.status,
      order.terminalCode,
      String(order.amount),
      order.currency,
      ...order.transactions.flatMap((transaction) => [
        transaction.id,
        transaction.type,
        transaction.status,
        transaction.paymentSystem,
        transaction.authorizationCode,
        String(transaction.amount),
      ]),
    ].some((value) => value.toLowerCase().includes(needle));
  });
  const selectedOrder = currentMerchantOrders.find((order) => order.id === selectedOrderId) || null;
  const currentMerchantTransactions = currentMerchantOrders.flatMap((order) =>
    order.transactions.map((transaction) => ({
      ...transaction,
      orderCode: order.orderCode,
      orderId: order.id,
      customer: order.customer,
      email: order.email,
      terminalCode: order.terminalCode,
      currency: order.currency,
      orderStatus: order.status,
    })),
  );
  const filteredTransactions = currentMerchantTransactions.filter((transaction) => {
    const needle = transactionQuery.toLowerCase();
    if (!needle) {
      return true;
    }

    return [
      transaction.id,
      transaction.type,
      transaction.status,
      transaction.paymentSystem,
      transaction.authorizationCode,
      String(transaction.amount),
      transaction.orderCode,
      transaction.customer,
      transaction.email,
      transaction.terminalCode,
      transaction.orderStatus,
    ].some((value) => value.toLowerCase().includes(needle));
  });
  const selectedTransaction =
    currentMerchantTransactions.find((transaction) => transaction.id === selectedTransactionId) || null;

  function authenticate(event) {
    event.preventDefault();
    const merchant = merchants.find(
      (item) =>
        item.adminEmail.toLowerCase() === login.email.toLowerCase() &&
        item.adminPassword === login.password,
    );

    if (!merchant) {
      setLoginError('Email o password non valide');
      return;
    }

    setLoginError('');
    setSession({ merchantId: merchant.id, email: merchant.adminEmail });
  }

  function createMerchant(event) {
    event.preventDefault();
    if (!session) {
      setLoginError('Accesso richiesto per creare un merchant');
      return;
    }

    const newMerchant = {
      ...merchantDraft,
      id: createId('mrc'),
      terminali: [],
      codiceMerchant: merchantDraft.codiceMerchant || `MRC-${String(merchants.length + 1).padStart(3, '0')}`,
    };
    setMerchants((items) => [...items, newMerchant]);
    setSession({ merchantId: newMerchant.id, email: newMerchant.adminEmail });
    setSelectedMerchantId(newMerchant.id);
    setMerchantDraft(emptyMerchant);
    setActiveView('merchant-list');
  }

  function updateMerchant(field, value, merchantId = currentMerchant.id) {
    setMerchants((items) =>
      items.map((merchant) =>
        merchant.id === merchantId ? { ...merchant, [field]: value } : merchant,
      ),
    );
  }

  function createTerminal(event) {
    event.preventDefault();
    const terminal = { ...terminalDraft, id: createId('trm') };
    setMerchants((items) =>
      items.map((merchant) =>
        merchant.id === currentMerchant.id
          ? { ...merchant, terminali: [...merchant.terminali, terminal] }
          : merchant,
      ),
    );
    setSelectedTerminalId(terminal.id);
    setTerminalDraft(emptyTerminal);
    setActiveView('terminal-list');
  }

  function updateTerminal(id, field, value) {
    setMerchants((items) =>
      items.map((merchant) =>
        merchant.id === currentMerchant.id
          ? {
              ...merchant,
              terminali: merchant.terminali.map((terminal) =>
                terminal.id === id ? { ...terminal, [field]: value } : terminal,
              ),
            }
          : merchant,
      ),
    );
  }

  function deleteTerminal(id) {
    setMerchants((items) =>
      items.map((merchant) =>
        merchant.id === currentMerchant.id
          ? { ...merchant, terminali: merchant.terminali.filter((terminal) => terminal.id !== id) }
          : merchant,
      ),
    );
    setSelectedTerminalId(null);
  }

  if (!session || !currentMerchant) {
    return (
      <main className="auth-shell">
        <section className="auth-panel" aria-label="Accesso amministratore merchant">
          <div className="brand-row">
            <div className="logo-mark">
              <ShieldCheck size={26} />
            </div>
            <div>
              <p className="eyebrow">Payment Gateway</p>
              <h1>Anagrafica merchant e terminali</h1>
            </div>
          </div>

          <div className="auth-grid">
            <form className="panel" onSubmit={authenticate}>
              <h2>Accesso amministratore</h2>
              <label>
                Email
                <input
                  required
                  type="email"
                  value={login.email}
                  onChange={(event) => setLogin({ ...login, email: event.target.value })}
                />
              </label>
              <label>
                Password
                <input
                  required
                  type="password"
                  value={login.password}
                  onChange={(event) => setLogin({ ...login, password: event.target.value })}
                />
              </label>
              {loginError && <p className="error">{loginError}</p>}
              <button className="primary-button" type="submit">
                <ShieldCheck size={18} />
                Entra
              </button>
            </form>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand-row compact">
          <div className="logo-mark">
            <CreditCard size={24} />
          </div>
          <div>
            <p className="eyebrow">Gateway admin</p>
            <strong>{currentMerchant.codiceMerchant}</strong>
          </div>
        </div>
        <nav className="tree-menu" aria-label="Menu principale">
          <div className="tree-group">
            <div className="tree-parent">
              <ChevronDown size={16} />
              <Building2 size={18} />
              <span>Merchant</span>
            </div>
            <div className="tree-children">
              <button
                className={activeView === 'merchant-list' ? 'active' : ''}
                type="button"
                onClick={() => setActiveView('merchant-list')}
              >
                <List size={16} />
                Lista merchant
              </button>
              <button
                className={activeView === 'merchant-new' ? 'active' : ''}
                type="button"
                onClick={() => setActiveView('merchant-new')}
              >
                <Plus size={16} />
                Nuovo merchant
              </button>
            </div>
          </div>
          <div className="tree-group">
            <div className="tree-parent">
              <ChevronDown size={16} />
              <MonitorSmartphone size={18} />
              <span>Terminali</span>
            </div>
            <div className="tree-children">
              <button
                className={activeView === 'terminal-list' ? 'active' : ''}
                type="button"
                onClick={() => setActiveView('terminal-list')}
              >
                <List size={16} />
                Lista terminali
              </button>
              <button
                className={activeView === 'terminal-new' ? 'active' : ''}
                type="button"
                onClick={() => setActiveView('terminal-new')}
              >
                <Plus size={16} />
                Nuovo terminale
              </button>
            </div>
          </div>
          <div className="tree-group">
            <div className="tree-parent">
              <ChevronDown size={16} />
              <CreditCard size={18} />
              <span>Ordini e transazioni</span>
            </div>
            <div className="tree-children">
              <button
                className={activeView === 'orders-list' ? 'active' : ''}
                type="button"
                onClick={() => setActiveView('orders-list')}
              >
                <List size={16} />
                Lista ordini
              </button>
              <button
                className={activeView === 'transactions-list' ? 'active' : ''}
                type="button"
                onClick={() => setActiveView('transactions-list')}
              >
                <Search size={16} />
                Lista transazioni
              </button>
            </div>
          </div>
          <button
            className={`tree-single ${activeView === 'security' ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveView('security')}
          >
            <UserRound size={18} />
            Sicurezza
          </button>
        </nav>
        <button className="ghost-button" type="button" onClick={() => setSession(null)}>
          <LogOut size={18} />
          Esci
        </button>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Merchant corrente</p>
            <h1>{currentMerchant.ragioneSociale}</h1>
          </div>
          <div className={`status-pill ${currentMerchant.stato.toLowerCase()}`}>
            {currentMerchant.stato}
          </div>
        </header>

        {activeView === 'merchant-list' && (
          <section className="merchant-layout">
            <div className="panel merchant-list-panel">
              <div className="section-toolbar">
                <div className="section-title">
                  <Store size={20} />
                  <h2>Lista merchant</h2>
                </div>
                <div className="list-controls">
                  <div className="search-box wide">
                    <Search size={16} />
                    <input
                      type="search"
                      placeholder="Ragione sociale, codice, P.IVA, email, stato"
                      value={merchantQuery}
                      onChange={(event) => setMerchantQuery(event.target.value)}
                    />
                  </div>
                  <label className="compact-field">
                    Ordina
                    <select value={merchantSort} onChange={(event) => setMerchantSort(event.target.value)}>
                      <option value="ragioneSociale,asc">Nome A-Z</option>
                      <option value="ragioneSociale,desc">Nome Z-A</option>
                      <option value="codiceMerchant,asc">Codice A-Z</option>
                      <option value="stato,asc">Stato</option>
                      <option value="terminali,desc">Terminali desc</option>
                    </select>
                  </label>
                  <label className="compact-field">
                    Size
                    <select
                      value={merchantSize}
                      onChange={(event) => setMerchantSize(Number(event.target.value))}
                    >
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                      <option value={50}>50</option>
                      <option value={100}>100</option>
                    </select>
                  </label>
                </div>
              </div>
              <div className="pagination-summary">
                <span>
                  {filteredMerchants.length} merchant trovati - pagina {normalizedMerchantPage + 1} di {merchantTotalPages}
                </span>
                <code>
                  page={merchantServerParams.page}&size={merchantServerParams.size}&sort={merchantServerParams.sort}&q={merchantServerParams.q || '*'}
                </code>
              </div>
              <div className="merchant-list-stage">
                <div className="entity-table merchant-windowed-list">
                  {merchantPageRows.map((merchant) => (
                    <div
                      key={merchant.id}
                      className={`merchant-row-card ${merchant.id === selectedMerchant?.id ? 'expanded' : ''}`}
                    >
                      <button
                        className={`entity-row merchant-row-toggle ${merchant.id === selectedMerchant?.id ? 'selected' : ''}`}
                        type="button"
                        aria-expanded={merchant.id === selectedMerchant?.id}
                        onClick={() => {
                          setSelectedMerchantId((currentId) => (currentId === merchant.id ? null : merchant.id));
                          setSelectedTerminalId(null);
                          setSelectedOrderId(null);
                          setSelectedTransactionId(null);
                        }}
                      >
                        <span>
                          <strong>{merchant.ragioneSociale}</strong>
                          <small>{merchant.codiceMerchant} - {merchant.adminEmail}</small>
                        </span>
                        <span>
                          <strong>P.IVA {merchant.partitaIva}</strong>
                          <small>{merchant.terminali.length} terminali - {merchant.paymentSystems.join(', ')}</small>
                        </span>
                        <span className={`status-pill ${merchant.stato.toLowerCase()}`}>
                          {merchant.stato}
                        </span>
                      </button>
                      {merchant.id === selectedMerchant?.id && (
                        <div className="merchant-inline-detail" aria-label="Dettaglio merchant selezionato">
                          <div className="inline-detail-header">
                            <div className="section-title">
                              <Building2 size={20} />
                              <h2>Dettaglio merchant</h2>
                            </div>
                            <small>{merchant.codiceMerchant} - {merchant.merchantBusinessName}</small>
                          </div>
                          <MerchantForm
                            merchant={merchant}
                            onChange={(field, value) => updateMerchant(field, value, merchant.id)}
                          />
                          <button className="primary-button" type="button">
                            <Save size={18} />
                            Salvato in locale
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                  {!filteredMerchants.length && <p className="empty-state">Nessun merchant trovato.</p>}
                </div>
                <div className="pagination-bar" aria-label="Paginazione merchant">
                  <button
                    type="button"
                    disabled={normalizedMerchantPage === 0}
                    onClick={() => setMerchantPage((page) => Math.max(0, page - 1))}
                  >
                    Precedente
                  </button>
                  <span>
                    {filteredMerchants.length ? merchantPageStart + 1 : 0}-
                    {Math.min(merchantPageStart + merchantSize, filteredMerchants.length)} di{' '}
                    {filteredMerchants.length}
                  </span>
                  <button
                    type="button"
                    disabled={normalizedMerchantPage >= merchantTotalPages - 1}
                    onClick={() => setMerchantPage((page) => Math.min(merchantTotalPages - 1, page + 1))}
                  >
                    Successiva
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeView === 'merchant-new' && (
          <section className="single-layout">
            <form className="panel" onSubmit={createMerchant}>
              <div className="section-title">
                <Plus size={20} />
                <h2>Nuovo merchant</h2>
              </div>
              <MerchantForm
                merchant={merchantDraft}
                includeSecurity
                onChange={(field, value) => setMerchantDraft({ ...merchantDraft, [field]: value })}
              />
              <button className="secondary-button" type="submit">
                <Plus size={18} />
                Crea merchant
              </button>
            </form>
          </section>
        )}

        {activeView === 'terminal-list' && (
          <section className="terminal-layout">
            <div className="panel terminal-list">
            <div className="section-toolbar">
              <div className="section-title">
                <MonitorSmartphone size={20} />
                <h2>Lista terminali</h2>
              </div>
              <div className="search-box">
                <Search size={16} />
                <input
                  type="search"
                  placeholder="Nome, codice, canale, stato, sistema pagamento"
                  value={terminalQuery}
                  onChange={(event) => setTerminalQuery(event.target.value)}
                />
              </div>
            </div>
            <p className="list-summary">{filteredTerminals.length} terminali trovati</p>
            <div className="terminal-table">
              {filteredTerminals.map((terminal) => (
                <button
                  key={terminal.id}
                  className={`terminal-row ${terminal.id === selectedTerminal?.id ? 'selected' : ''}`}
                  type="button"
                  onClick={() => setSelectedTerminalId(terminal.id)}
                >
                  <span>
                    <strong>{terminal.nome}</strong>
                    <small>{terminal.codiceTerminale} - {terminal.paymentSystems.join(', ')}</small>
                  </span>
                  <span>
                    <strong>{terminal.canale}</strong>
                    <small>{currentMerchant.codiceMerchant}</small>
                  </span>
                  <span className={`status-pill ${terminal.stato.toLowerCase()}`}>
                    {terminal.stato}
                  </span>
                </button>
              ))}
              {!filteredTerminals.length && <p className="empty-state">Nessun terminale trovato.</p>}
            </div>
          </div>

            <div className="panel">
              <div className="section-title">
                <Smartphone size={20} />
                <h2>Dettaglio terminale</h2>
              </div>
              {selectedTerminal ? (
                <>
                  <TerminalForm
                    terminal={selectedTerminal}
                    merchantSystems={currentMerchant.paymentSystems}
                    onChange={(field, value) => updateTerminal(selectedTerminal.id, field, value)}
                  />
                  <button
                    className="danger-button"
                    type="button"
                    onClick={() => deleteTerminal(selectedTerminal.id)}
                  >
                    <Trash2 size={18} />
                    Elimina
                  </button>
                </>
              ) : (
                <p className="empty-state">Seleziona un terminale per modificarlo.</p>
              )}
            </div>
          </section>
        )}

        {activeView === 'terminal-new' && (
          <section className="single-layout">
            <form className="panel" onSubmit={createTerminal}>
              <div className="section-title">
                <Plus size={20} />
                <h2>Nuovo terminale</h2>
              </div>
              <TerminalForm
                terminal={terminalDraft}
                merchantSystems={currentMerchant.paymentSystems}
                onChange={(field, value) => setTerminalDraft({ ...terminalDraft, [field]: value })}
              />
              <button className="secondary-button" type="submit">
                <Plus size={18} />
                Aggiungi
              </button>
            </form>
          </section>
        )}

        {activeView === 'orders-list' && (
          <section className="orders-layout">
            <div className="panel">
              <div className="section-toolbar">
                <div className="section-title">
                  <CreditCard size={20} />
                  <h2>Lista ordini</h2>
                </div>
                <div className="search-box wide">
                  <Search size={16} />
                  <input
                    type="search"
                    placeholder="Ordine, cliente, importo, terminale, tipo transazione"
                    value={orderQuery}
                    onChange={(event) => setOrderQuery(event.target.value)}
                  />
                </div>
              </div>
              <p className="list-summary">
                {filteredOrders.length} ordini trovati - {transactionTypes.join(', ')}
              </p>
              <div className="entity-table">
                {filteredOrders.map((order) => (
                  <button
                    key={order.id}
                    className={`order-row ${order.id === selectedOrder?.id ? 'selected' : ''}`}
                    type="button"
                    onClick={() => {
                      setSelectedOrderId(order.id);
                      setSelectedTransactionId(null);
                    }}
                  >
                    <span>
                      <strong>{order.orderCode}</strong>
                      <small>{order.customer} - {order.email}</small>
                    </span>
                    <span>
                      <strong>{formatMoney(order.amount, order.currency)}</strong>
                      <small>{order.terminalCode} - {formatDateTime(order.createdAt)}</small>
                    </span>
                    <span>
                      <strong>{order.transactions.length} transazioni</strong>
                      <small>{order.transactions.map((transaction) => transaction.type).join(', ')}</small>
                    </span>
                    <span className={`status-pill ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </button>
                ))}
                {!filteredOrders.length && <p className="empty-state">Nessun ordine trovato.</p>}
              </div>
            </div>

            <div className="panel">
              <div className="section-title">
                <List size={20} />
                <h2>Dettaglio transazioni</h2>
              </div>
              {selectedOrder ? (
                <>
                  <div className="order-summary">
                    <span>
                      <small>Ordine</small>
                      <strong>{selectedOrder.orderCode}</strong>
                    </span>
                    <span>
                      <small>Importo</small>
                      <strong>{formatMoney(selectedOrder.amount, selectedOrder.currency)}</strong>
                    </span>
                    <span>
                      <small>Stato</small>
                      <strong>{selectedOrder.status}</strong>
                    </span>
                  </div>
                  <div className="transaction-table">
                    {selectedOrder.transactions.map((transaction) => (
                      <div className="transaction-row" key={transaction.id}>
                        <span className="type-pill">{transaction.type}</span>
                        <span>
                          <strong>{formatMoney(transaction.amount, selectedOrder.currency)}</strong>
                          <small>{transaction.paymentSystem}</small>
                        </span>
                        <span>
                          <strong>{transaction.status}</strong>
                          <small>Auth {transaction.authorizationCode}</small>
                        </span>
                        <span>
                          <strong>{formatDateTime(transaction.createdAt)}</strong>
                          <small>{transaction.id}</small>
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="empty-state">Seleziona un ordine per visualizzare le transazioni.</p>
              )}
            </div>
          </section>
        )}

        {activeView === 'transactions-list' && (
          <section className="orders-layout">
            <div className="panel">
              <div className="section-toolbar">
                <div className="section-title">
                  <CreditCard size={20} />
                  <h2>Lista transazioni</h2>
                </div>
                <div className="search-box wide">
                  <Search size={16} />
                  <input
                    type="search"
                    placeholder="Tipo, ID transazione, ordine, cliente, importo, autorizzazione"
                    value={transactionQuery}
                    onChange={(event) => setTransactionQuery(event.target.value)}
                  />
                </div>
              </div>
              <p className="list-summary">
                {filteredTransactions.length} transazioni trovate - {transactionTypes.join(', ')}
              </p>
              <div className="transaction-table">
                {filteredTransactions.map((transaction) => (
                  <button
                    className={`transaction-search-row ${
                      transaction.id === selectedTransaction?.id ? 'selected' : ''
                    }`}
                    key={transaction.id}
                    type="button"
                    onClick={() => {
                      setSelectedTransactionId(transaction.id);
                      setSelectedOrderId(transaction.orderId);
                    }}
                  >
                    <span className="type-pill">{transaction.type}</span>
                    <span>
                      <strong>{transaction.id}</strong>
                      <small>{transaction.orderCode} - {transaction.customer}</small>
                    </span>
                    <span>
                      <strong>{formatMoney(transaction.amount, transaction.currency)}</strong>
                      <small>{transaction.paymentSystem} - Auth {transaction.authorizationCode}</small>
                    </span>
                    <span>
                      <strong>{transaction.status}</strong>
                      <small>{formatDateTime(transaction.createdAt)}</small>
                    </span>
                  </button>
                ))}
                {!filteredTransactions.length && <p className="empty-state">Nessuna transazione trovata.</p>}
              </div>
            </div>

            <div className="panel">
              <div className="section-title">
                <List size={20} />
                <h2>Dettaglio transazione</h2>
              </div>
              {selectedTransaction ? (
                <>
                  <div className="order-summary">
                    <span>
                      <small>Transazione</small>
                      <strong>{selectedTransaction.id}</strong>
                    </span>
                    <span>
                      <small>Tipo</small>
                      <strong>{selectedTransaction.type}</strong>
                    </span>
                    <span>
                      <small>Importo</small>
                      <strong>{formatMoney(selectedTransaction.amount, selectedTransaction.currency)}</strong>
                    </span>
                  </div>
                  <div className="transaction-detail">
                    <span>
                      <small>Ordine</small>
                      <strong>{selectedTransaction.orderCode}</strong>
                    </span>
                    <span>
                      <small>Cliente</small>
                      <strong>{selectedTransaction.customer}</strong>
                    </span>
                    <span>
                      <small>Terminale</small>
                      <strong>{selectedTransaction.terminalCode}</strong>
                    </span>
                    <span>
                      <small>Sistema pagamento</small>
                      <strong>{selectedTransaction.paymentSystem}</strong>
                    </span>
                    <span>
                      <small>Autorizzazione</small>
                      <strong>{selectedTransaction.authorizationCode}</strong>
                    </span>
                    <span>
                      <small>Data</small>
                      <strong>{formatDateTime(selectedTransaction.createdAt)}</strong>
                    </span>
                  </div>
                </>
              ) : (
                <p className="empty-state">Seleziona una transazione per visualizzare il dettaglio.</p>
              )}
            </div>
          </section>
        )}

        {activeView === 'security' && (
          <section className="single-layout">
            <div className="panel">
              <div className="section-title">
                <ShieldCheck size={20} />
                <h2>Sicurezza interna</h2>
              </div>
              <label>
                Email amministratore
                <input
                  type="email"
                  value={currentMerchant.adminEmail}
                  onChange={(event) => updateMerchant('adminEmail', event.target.value)}
                />
              </label>
              <label>
                Password amministratore
                <input
                  type="password"
                  value={currentMerchant.adminPassword}
                  onChange={(event) => updateMerchant('adminPassword', event.target.value)}
                />
              </label>
              <div className="security-note">
                <ShieldCheck size={18} />
                <span>Credenziali associate al merchant in fase di creazione.</span>
              </div>
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

function MerchantForm({ merchant, includeSecurity = false, onChange }) {
  const tabs = [
    {
      id: 'identity',
      label: 'Identificazione',
      title: 'Identificazione commerciante',
      content: (
        <div className="form-grid">
          <MerchantInput required label="Codice Commerciante" field="codiceMerchant" merchant={merchant} onChange={onChange} />
          <MerchantInput label="Amex Id" field="amexId" merchant={merchant} onChange={onChange} />
          <MerchantInput required label="Nome Commerciante" field="ragioneSociale" merchant={merchant} onChange={onChange} />
          <MerchantSelect
            label="Codice Nazione"
            field="codiceNazione"
            merchant={merchant}
            onChange={onChange}
            options={['ITALY', 'GREECE', 'FRANCE', 'GERMANY', 'SPAIN', 'PORTUGAL']}
          />
          <MerchantInput required type="email" label="Indirizzo Email Referente" field="adminEmail" merchant={merchant} onChange={onChange} />
          <MerchantInput label="Holding Id" field="holdingId" merchant={merchant} onChange={onChange} />
          <MerchantInput label="MerchantBusinessName" field="merchantBusinessName" merchant={merchant} onChange={onChange} />
          <MerchantInput required label="Partita Iva" field="partitaIva" merchant={merchant} onChange={onChange} />
          <MerchantInput label="MerchantIndustryCategory" field="merchantIndustryCategory" merchant={merchant} onChange={onChange} />
          <MerchantSelect
            label="Colore di sfondo Pagina di Cassa"
            field="checkoutBackgroundColor"
            merchant={merchant}
            onChange={onChange}
            options={['Bianca', 'Blu', 'Nera']}
          />
          <MerchantInput type="datetime-local" label="Data creazione" field="dataCreazione" merchant={merchant} onChange={onChange} />
        </div>
      ),
    },
    {
      id: 'gateway',
      label: 'Gateway',
      title: 'Configurazione gateway',
      content: (
        <div className="form-grid">
          <div className="checkbox-grid">
            <MerchantCheckbox label="Spostamento di responsabilita" field="liabilityShift" merchant={merchant} onChange={onChange} />
            <MerchantCheckbox label="S2S Blacklisted" field="s2sBlacklisted" merchant={merchant} onChange={onChange} />
          </div>
          <MerchantInput label="Codice Categoria" field="codiceCategoria" merchant={merchant} onChange={onChange} />
          <MerchantInput label="PagoBancomatWeb Id" field="pagoBancomatWebId" merchant={merchant} onChange={onChange} />
          <MerchantInput label="Acquirer Id" field="acquirerId" merchant={merchant} onChange={onChange} />
          <MerchantInput label="Sito ecommerce" field="sitoWeb" merchant={merchant} onChange={onChange} />
          <MerchantSelect
            label="Stato"
            field="stato"
            merchant={merchant}
            onChange={onChange}
            options={['Attivo', 'Sospeso', 'Disattivato']}
          />
          <PaymentSelector
            selected={merchant.paymentSystems || merchantDefaults.paymentSystems}
            onChange={(systems) => onChange('paymentSystems', systems)}
          />
        </div>
      ),
    },
    {
      id: 'wallets',
      label: 'Wallet',
      title: 'Wallet e localizzazione',
      content: (
        <div className="form-grid">
          <MerchantInput label="AlipayPartnerId" field="alipayPartnerId" merchant={merchant} onChange={onChange} />
          <MerchantInput label="AlipayPartnerKey" field="alipayPartnerKey" merchant={merchant} onChange={onChange} />
          <MerchantInput label="JiffyTag" field="jiffyTag" merchant={merchant} onChange={onChange} />
          <MerchantInput label="Town" field="town" merchant={merchant} onChange={onChange} />
          <MerchantInput label="Street" field="street" merchant={merchant} onChange={onChange} />
          <MerchantInput label="ZipCode" field="zipCode" merchant={merchant} onChange={onChange} />
          <MerchantInput label="Region" field="region" merchant={merchant} onChange={onChange} />
        </div>
      ),
    },
    {
      id: 'apple-google',
      label: 'Apple/Google',
      title: 'Google, Apple e S2S',
      content: (
        <div className="form-grid">
          <MerchantInput label="Nome commerciante a Google" field="googleMerchantName" merchant={merchant} onChange={onChange} />
          <MerchantInput label="Dominio commerciante a Google" field="googleMerchantDomain" merchant={merchant} onChange={onChange} />
          <MerchantInput label="Nome Negozio a Apple" field="appleStoreName" merchant={merchant} onChange={onChange} />
          <MerchantInput label="Dominio commerciante a Apple" field="appleMerchantDomain" merchant={merchant} onChange={onChange} />
          <MerchantFileInput label="Provider file" field="appleMerchantDomainFile" merchant={merchant} onChange={onChange} />
          <div className="checkbox-grid">
            <MerchantCheckbox label="Apple S2S Abilitato" field="appleS2SEnabled" merchant={merchant} onChange={onChange} />
            <MerchantCheckbox label="Apple S2S TOS accettato" field="appleS2STosAccepted" merchant={merchant} onChange={onChange} />
          </div>
          <MerchantInput type="password" label="S2S p12 Password" field="s2sP12Password" merchant={merchant} onChange={onChange} />
          <MerchantInput type="datetime-local" label="Certificato expirazione" field="certificateExpiration" merchant={merchant} onChange={onChange} />
          <MerchantFileInput label="Carica nuovo certificato" field="certificateFileName" merchant={merchant} onChange={onChange} />
        </div>
      ),
    },
    {
      id: 'recurring',
      label: 'Ricorrenti',
      title: 'Rate/Pagamenti Ricorrenti',
      content: (
        <div className="form-grid">
          <div className="checkbox-grid">
            <MerchantCheckbox label="MIT Abilitato" field="mitEnabled" merchant={merchant} onChange={onChange} />
          </div>
          <MerchantInput type="number" label="Numero massimo Per Card" field="recurringMaxCard" merchant={merchant} onChange={onChange} />
          <MerchantInput type="number" label="Numero massimo Per PayPal" field="recurringMaxPaypal" merchant={merchant} onChange={onChange} />
          <MerchantInput type="number" label="Importo individuale Min" field="recurringMinAmount" merchant={merchant} onChange={onChange} />
          <MerchantInput type="number" label="Importo individuale Max" field="recurringMaxAmount" merchant={merchant} onChange={onChange} />
          <MerchantInput type="number" label="Importo mensile massimo per carta" field="recurringMonthlyMaxCard" merchant={merchant} onChange={onChange} />
          <MerchantInput type="number" label="Numero di Tentativi" field="retryCount" merchant={merchant} onChange={onChange} />
          <MerchantInput type="number" label="Intervallo Tentativi" field="retryInterval" merchant={merchant} onChange={onChange} />
          <div className="checkbox-grid">
            <MerchantCheckbox label="Annulla Rata quando pagamento non riesce" field="cancelInstallmentOnFailure" merchant={merchant} onChange={onChange} />
          </div>
          <MerchantInput label="Gruppo Pagamenti Ricorrenti" field="recurringPaymentGroup" merchant={merchant} onChange={onChange} />
          <div className="checkbox-grid">
            <MerchantCheckbox label="AmazonPay" field="recurringAmazonPay" merchant={merchant} onChange={onChange} />
            <MerchantCheckbox label="Paypal" field="recurringPaypal" merchant={merchant} onChange={onChange} />
          </div>
        </div>
      ),
    },
    {
      id: 'amazon',
      label: 'Amazon Pay',
      title: 'Amazon Pay',
      content: (
        <div className="form-grid">
          <div className="checkbox-grid">
            <MerchantCheckbox label="Amazon Pay / Amazon TOS accettato" field="amazonTosAccepted" merchant={merchant} onChange={onChange} />
          </div>
          <MerchantInput label="COMM.LANGUAGE" field="communicationLanguage" merchant={merchant} onChange={onChange} />
          <MerchantInput label="SRICISPAAID" field="sricispaId" merchant={merchant} onChange={onChange} />
          <MerchantInput label="Amazon Client Id" field="amazonClientId" merchant={merchant} onChange={onChange} />
          <MerchantInput label="Amazon Seller Id" field="amazonSellerId" merchant={merchant} onChange={onChange} />
          <MerchantInput label="Amazon MWS Auth Token" field="amazonMwsAuthToken" merchant={merchant} onChange={onChange} />
          <MerchantSelect
            label="Select Amazon Capture Type"
            field="amazonCaptureType"
            merchant={merchant}
            onChange={onChange}
            options={['Capture later', 'Capture now']}
          />
        </div>
      ),
    },
  ];

  if (includeSecurity) {
    tabs.push({
      id: 'security',
      label: 'Sicurezza',
      title: 'Sicurezza amministratore',
      content: (
        <div className="form-grid">
          <MerchantInput required type="password" label="Password" field="adminPassword" merchant={merchant} onChange={onChange} />
        </div>
      ),
    });
  }

  const [activeTab, setActiveTab] = React.useState(tabs[0].id);
  const selectedTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <div className="merchant-form">
      <div className="merchant-tabs" role="tablist" aria-label="Sezioni anagrafica merchant">
        {tabs.map((tab) => (
          <button
            aria-selected={tab.id === activeTab}
            className={tab.id === activeTab ? 'active' : ''}
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            role="tab"
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <fieldset className="merchant-section">
        <legend>{selectedTab.title}</legend>
        {selectedTab.content}
      </fieldset>
    </div>
  );
}

function MerchantInput({ field, label, merchant, onChange, type = 'text', required = false }) {
  return (
    <label>
      {label}
      <input
        required={required}
        type={type}
        value={merchant[field] ?? ''}
        onChange={(event) => onChange(field, event.target.value)}
      />
    </label>
  );
}

function MerchantSelect({ field, label, merchant, onChange, options }) {
  return (
    <label>
      {label}
      <select value={merchant[field] ?? ''} onChange={(event) => onChange(field, event.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function MerchantCheckbox({ field, label, merchant, onChange }) {
  return (
    <label className="checkbox-field">
      <input
        type="checkbox"
        checked={Boolean(merchant[field])}
        onChange={(event) => onChange(field, event.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}

function MerchantFileInput({ field, label, merchant, onChange }) {
  return (
    <label>
      {label}
      <input type="file" onChange={(event) => onChange(field, event.target.files?.[0]?.name || '')} />
      {merchant[field] && <small>{merchant[field]}</small>}
    </label>
  );
}

function TerminalForm({ terminal, merchantSystems, onChange }) {
  return (
    <div className="form-grid">
      <label>
        Nome
        <input required value={terminal.nome} onChange={(event) => onChange('nome', event.target.value)} />
      </label>
      <label>
        Codice terminale
        <input
          required
          value={terminal.codiceTerminale}
          onChange={(event) => onChange('codiceTerminale', event.target.value)}
        />
      </label>
      <label>
        Canale
        <select value={terminal.canale} onChange={(event) => onChange('canale', event.target.value)}>
          <option>Web</option>
          <option>Mobile app</option>
          <option>Marketplace</option>
          <option>Link payment</option>
        </select>
      </label>
      <label>
        Stato
        <select value={terminal.stato} onChange={(event) => onChange('stato', event.target.value)}>
          <option>Attivo</option>
          <option>Sospeso</option>
          <option>Disattivato</option>
        </select>
      </label>
      <PaymentSelector
        available={merchantSystems}
        selected={terminal.paymentSystems}
        onChange={(systems) => onChange('paymentSystems', systems)}
      />
    </div>
  );
}

function PaymentSelector({ available = paymentSystems, selected, onChange }) {
  function toggle(system) {
    const next = selected.includes(system)
      ? selected.filter((item) => item !== system)
      : [...selected, system];
    onChange(next.length ? next : [system]);
  }

  return (
    <fieldset className="payment-selector">
      <legend>Sistemi di pagamento</legend>
      <div>
        {paymentSystems.map((system) => (
          <label key={system} className={!available.includes(system) ? 'disabled-option' : ''}>
            <input
              type="checkbox"
              disabled={!available.includes(system)}
              checked={selected.includes(system)}
              onChange={() => toggle(system)}
            />
            <span>{system}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

createRoot(document.getElementById('root')).render(<App />);
