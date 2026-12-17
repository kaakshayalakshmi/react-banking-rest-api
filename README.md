# React Banking REST API

A beginner-friendly React customer registration and account opening module.

## Run locally

Use Node.js 22 or later.

```bash
npm install
npm install -D json-server@0.17
npm run server
```

In a second terminal:

```bash
npm run dev
```

The API runs on port 3001 and Vite normally runs on port 5173.
Use npm run build to compile the application.

## Concepts

- Field.jsx: reusable label, input, dropdown and error message.
- GET /customers?pan=...: check duplicate PAN.
- POST /customers and POST /accounts: create records.
- Content-Type, JSON.stringify, res.ok and res.json.
- json-server generates numeric IDs; the UI displays C1001, C1002, etc.
- Accounts reference the numeric customer ID.
- Controlled inputs, validation, props, callbacks and conditional GSTIN.

## Test data

Use fictional details: Ravi Kumar, 9876543210, ravi@example.com,
2000-01-01, ABCDE1234F, Sample Address.
Save once, then refresh and try the same PAN to test duplicate checking.
For CURRENT use 36ABCDE1234F1Z5 as sample GSTIN.

Data persists in db.json. This is a local learning demo, not a real banking system.
Never enter real personal data or commit populated db.json records.

## Validation and API checks

- Invalid customer details stop submission before any API request.
- Duplicate PAN records are rejected before POST.
- CURRENT requires a 15-character GSTIN; SAVINGS clears GSTIN.
- Failed HTTP responses display an error in the form.

Run both local servers to verify the complete browser workflow.
