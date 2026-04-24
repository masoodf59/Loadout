# Plaid Integration Implementation Guide

## Overview

The CheckoutForm component now includes Plaid integration for secure bank account connections. Users can either connect their bank via Plaid or enter bank details manually.

## Frontend Implementation

### Components Updated

- **CheckoutForm.tsx**: Updated to include Plaid Link integration and UI

### New Service File

- **PlaidServices.tsx**: Contains all Plaid API endpoints

### Flow Diagram

```
1. User clicks "Connect Bank"
   ↓
2. Frontend calls /plaid/create-link-token
   ↓
3. Plaid Link modal opens for user authentication
   ↓
4. User authenticates with their bank
   ↓
5. onSuccess callback receives public_token
   ↓
6. Frontend calls /plaid/exchange-token with public_token
   ↓
7. Backend returns processor_token and saves to DB
   ↓
8. Account appears in "Connected Bank Accounts" list
   ↓
9. User selects account for payment
   ↓
10. On form submission, plaidAccountId is sent to /payment/plan
```

## Backend Endpoints Required

### 1. Create Link Token

**Endpoint:** `POST /plaid/create-link-token`

**Request:**

```json
{}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "link_token": "link_prod_xxxxx"
  }
}
```

### 2. Exchange Token

**Endpoint:** `POST /plaid/exchange-token`

**Request:**

```json
{
  "public_token": "public_prod_xxxxx"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "account_id": "processor_token_xxxxx"
  }
}
```

### 3. Get Saved Accounts

**Endpoint:** `GET /plaid/saved-accounts`

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "processor_token_xxxxx",
      "bank_name": "Chase Bank",
      "account_type": "checking",
      "last_four": "1234"
    }
  ]
}
```

### 4. Delete Saved Account

**Endpoint:** `DELETE /plaid/saved-accounts/:accountId`

**Response:**

```json
{
  "success": true,
  "message": "Account deleted successfully"
}
```

### 5. Update Purchase Plan Endpoint

**Endpoint:** `POST /payment/plan`

**Request with Plaid:**

```json
{
  "planId": "plan_id",
  "customerInfo": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address1": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zip": "10001",
    "country": "United States"
  },
  "bankInfo": {
    "plaidAccountId": "processor_token_xxxxx"
  }
}
```

**Request with Manual Entry:**

```json
{
  "planId": "plan_id",
  "customerInfo": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address1": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zip": "10001",
    "country": "United States"
  },
  "bankInfo": {
    "routingNumber": "123456789",
    "accountNumber": "9876543210",
    "bankName": "Chase Bank"
  }
}
```

## Frontend Features

### 1. Connect Bank Account

- Click "Connect Bank Account" button
- Plaid Link modal opens
- User authenticates with their bank
- Account automatically appears in the connected accounts list

### 2. Connected Bank Accounts List

- Displays all saved bank accounts
- Shows bank name and last 4 digits of account
- Users can select an account to use for payment
- "Remove" button to delete saved accounts
- "Connect Another Account" button to add more accounts

### 3. Manual Entry Option

- Toggle "Enter bank details manually"
- Fill in Bank Name, Account Number, and Routing Number
- Form validation ensures required fields are filled

### 4. Form Validation

- At least one payment method must be provided (either Plaid or manual)
- All customer information is required
- Routing number must be 9 digits (manual entry only)

## User Story

1. **First-time user with no saved accounts:**
   - Sees "Connect Bank Account" button
   - Clicks to open Plaid Link
   - Authenticates with bank
   - Account appears in list for selection
   - Submits form for payment

2. **Returning user with saved accounts:**
   - Sees list of previously connected accounts
   - Can select one to use
   - Can add another account
   - Can remove old accounts
   - Submits form for payment

3. **User preferring manual entry:**
   - Checks "Enter bank details manually"
   - Fills in bank details
   - Submits form for payment

## Dependencies

### npm packages

- `react-plaid-link`: ^1.3.0 or higher (already installed)

### Setup Requirements

1. Plaid API keys configured on backend
2. Plaid environment (Sandbox, Development, or Production) set up
3. Backend database schema to store processor tokens

## Database Schema Recommendation

```sql
-- Store saved bank accounts
CREATE TABLE plaid_bank_accounts (
  id VARCHAR(255) PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  processor_token VARCHAR(255) NOT NULL UNIQUE,
  bank_name VARCHAR(255),
  account_type VARCHAR(50),
  last_four VARCHAR(4),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Store transaction history
CREATE TABLE payments (
  id VARCHAR(255) PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  plan_id VARCHAR(255),
  plaid_account_id VARCHAR(255),
  amount DECIMAL(10, 2),
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (plaid_account_id) REFERENCES plaid_bank_accounts(id)
);
```

## Error Handling

The component handles:

- Plaid initialization errors
- Token exchange failures
- Account deletion errors
- Network errors
- Form validation errors

All errors are displayed using toast notifications with appropriate messages.

## Security Notes

1. Processor tokens are secure and can only be used by your backend
2. Public tokens are single-use and expire quickly
3. User bank credentials are never stored locally
4. All sensitive data transmitted over HTTPS

## Testing Checklist

- [ ] Connect bank account flow works end-to-end
- [ ] Account appears in saved list after connection
- [ ] Manual entry form works with validation
- [ ] Form submission sends correct payload
- [ ] Delete account removes from list and updates form
- [ ] Add another account from saved list works
- [ ] Form validation prevents submission without payment method
- [ ] Error messages display correctly
- [ ] Loading states work appropriately

## Troubleshooting

### Plaid Link doesn't open

- Ensure linkToken was created successfully
- Check browser console for errors
- Verify Plaid API credentials on backend

### Account not appearing after connection

- Check backend /plaid/exchange-token response
- Verify account data is being saved to database
- Ensure /plaid/saved-accounts endpoint returns data

### Payment fails with plaid_account_id

- Verify processor token is still valid
- Check backend payment processing logic
- Ensure Plaid integration on backend is complete

## Future Enhancements

- Add account verification (micro-deposits)
- Implement ACH transfer retry logic
- Add payment history UI
- Real-time transaction status updates
- Support for multiple payment methods
