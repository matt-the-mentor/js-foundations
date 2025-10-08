import { describe, it, expect } from "vitest";
import { BankAccount } from "./solution.js";

describe("Problem 3: Bank Account Class", () => {
  it("should initialize with default balance of 0", () => {
    const account = new BankAccount();
    expect(account.getBalance()).toBe(0);
  });

  it("should initialize with provided balance", () => {
    const account = new BankAccount(100);
    expect(account.getBalance()).toBe(100);
  });

  it("should deposit money and return new balance", () => {
    const account = new BankAccount(100);
    const newBalance = account.deposit(50);
    expect(newBalance).toBe(150);
    expect(account.getBalance()).toBe(150);
  });

  it("should withdraw money and return new balance", () => {
    const account = new BankAccount(100);
    const newBalance = account.withdraw(30);
    expect(newBalance).toBe(70);
    expect(account.getBalance()).toBe(70);
  });

  it("should handle multiple transactions", () => {
    const account = new BankAccount(100);
    account.deposit(50);
    account.withdraw(30);
    account.deposit(20);
    expect(account.getBalance()).toBe(140);
  });

  it("should throw error when withdrawing more than balance", () => {
    const account = new BankAccount(100);
    expect(() => account.withdraw(200)).toThrow("Insufficient funds");
  });

  it("should throw error when withdrawing from empty account", () => {
    const account = new BankAccount(0);
    expect(() => account.withdraw(10)).toThrow("Insufficient funds");
  });

  it("should allow withdrawing exact balance", () => {
    const account = new BankAccount(100);
    account.withdraw(100);
    expect(account.getBalance()).toBe(0);
  });
});
