# Problem 3: Bank Account Class

Create a `BankAccount` class that manages a simple bank account with deposit, withdraw, and balance checking functionality.

## Requirements

- Constructor should accept an initial balance (default to 0)
- `deposit(amount)` - adds money to the account, returns new balance
- `withdraw(amount)` - removes money from the account if sufficient funds exist, returns new balance
- `withdraw(amount)` - throws an error if trying to withdraw more than the current balance
- `getBalance()` - returns the current balance
- Balance should never be directly accessible/modifiable from outside the class

## Examples

```javascript
const account = new BankAccount(100);
account.deposit(50); // returns 150
account.withdraw(30); // returns 120
account.getBalance(); // returns 120
account.withdraw(200); // throws Error: "Insufficient funds"
```

## Testing

Run tests for this problem:

```bash
npm test -- problem-3
```
