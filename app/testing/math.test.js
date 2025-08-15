const { add, subtract, multiply, divide, sqrt, max } = require("./math");

// Addition test
describe("Testing math equations", () => {
  test("Add and return the sum of two numbers", () => {
    expect(add(3, 3)).toBe(6);
    expect(add(-3, 5)).toBe(2);
  });

  // Subtraction test
  test("Subtract and return the difference of two numbers", () => {
    expect(subtract(5, 2)).toBe(3);
    expect(subtract(3, 4)).toBe(-1);
  });

  // Multiplication test
  test("Mulitply and return the product of two numbers", () => {
    expect(multiply(5, 2)).toBe(10);
    expect(multiply(-1, 5)).toBe(-5);
  });

  // Divide test
  test("Divide and return the quotient of two numbers", () => {
    expect(divide(6, 3)).toBe(2);
    expect(divide(-9, 3)).toBe(-3);
  });

  // Square root test
  test("Returns the square root of a number", () => {
    expect(sqrt(9)).toBe(3);
    expect(sqrt(3)).toBeCloseTo(1.7320508075688772, 10);
  });

  // Maximum test
  test("Returns the maximum of two numbers", () => {
    expect(max(2, 6)).toBe(6);
    expect(max(-4, -2)).toBe(-2);
    expect(max(8, 8)).toBe(8);
  });
});
