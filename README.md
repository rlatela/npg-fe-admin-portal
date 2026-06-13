# npg-fe-admin-portal

Applicazione frontend React per un Payment Gateway ecommerce. Gestisce anagrafica merchant, terminali, ordini e transazioni con mock Node eseguibili singolarmente.

## Avvio in VS Code

1. Apri questa cartella in VS Code.
2. Installa le dipendenze:

```bash
npm install
```

3. Avvia l'app:

```bash
npm run dev
```

## Accesso demo

- Email: `admin@acme-store.it`
- Password: `Password123!`

La sicurezza interna usa l'email dell'amministratore configurata in fase di creazione merchant.

## Mock Node

Ogni funzione principale ha un mock eseguibile singolarmente:

```bash
npm run mock:login
npm run mock:create-merchant
npm run mock:generate-merchants
npm run mock:list-merchants
npm run mock:list-merchants-paginated
npm run mock:update-merchant
npm run mock:create-terminal
npm run mock:list-terminals
npm run mock:update-terminal
npm run mock:delete-terminal
```

Per lanciarli tutti:

```bash
npm run mock:run-all
```
