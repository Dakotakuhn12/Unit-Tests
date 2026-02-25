class BankAccount {
  constructor(startingBalance = 0) {
    if (!Number.isFinite(startingBalance) || startingBalance < 0) {
      throw new Error("starting balance must be non negative");
    }

    this.balance = startingBalance;
  }

  deposit(amount) {
    if (!Number.isFinite(amount) || amount < 0) {
      throw new Error("amount must be non negative");
    }

    this.balance += amount;
    return this.balance;
  }

  withdraw(amount) {
    if (!Number.isFinite(amount) || amount < 0) {
      throw new Error("amount must be non negative");
    }

    if (amount > this.balance) {
      throw new Error("insufficient funds");
    }
    this.balance -= amount;
    return this.balance;
  }
  getBalance() {
    return this.balance;
  }
}
module.exports = BankAccount;
