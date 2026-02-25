const BankAccount = require("./bankaccount");
describe("bankaccount", () => {
  test("starts with a given balance", () => {
    const acct = new BankAccount(50);
    expect(acct.getBalance()).toBe(50);
  });
  test("defualts to balance of zero", () => {
    const acct = new BankAccount();
    expect(acct.getBalance()).toBe(0);
  });
  test("15 is added to acct", () => {
    const acct = new BankAccount();
    expect(acct.deposit(15)).toBe(15);
  });
  test("verify Withdrawl", () => {
    const acct = new BankAccount(10);
    expect(acct.withdraw(8)).toBe(2);
  });
  test("throws on invalid withdraw", () => {
    const acct = new BankAccount(15);
    expect(() => acct.withdraw(-1).toThrow());
    expect(() => acct.withdraw("dog").toThrow());
    expect(() => acct.withdraw(16).toThrow());
  });
});
describe("testing random data types", () => {
  test("method that returns string", () => {
    expect(greet("coby")).toBe("hello coby");
  });
  test("method that returns an array", () => {
    expect(getECTSLabs()).toContain("CMP");
    expect(getECTSLabs()).toEqual(["CMP", "CMN", "DDE"]);
  });
  test("method that returns an object", () => {
    expect(getDuck()).toEqual({ name: "fred", color: "red" });
  });
  test("get total cost test", () => {
    expect(getTotalValue(2, 3)).toBe(6.36);
  });
  test("evaluate tax", () => {
    expect(determinetax(1)).toBe(0.06);
  });
});
function greet(name) {
  return `hello ${name}`;
}
function getECTSLabs() {
  return ["CMP", "CMN", "DDE"];
}
function getDuck() {
  return { name: "fred", color: "red" };
}
function getTotalValue(cost, qty) {
  totalcost = cost * qty;
  return totalcost + determinetax(totalcost);
}
function determinetax(value) {
  return value * 0.06;
}
//function absolute(number) {
//return number >= 0 ? number : -number;
//}
//test("our first test", () => {
//  expect(1).toBe(1);
//});
//test("absolute", () => {
//  expect(absolute(-1)).toBe(1);
//});
