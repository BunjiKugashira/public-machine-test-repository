/**
 * Returns the sum of the given array of numbers.
 *
 * @param {number[]} numbers
 * @returns {number}
 * @throws {TypeError} If an element is not a number.
 */
export function sum(numbers) {
  let total = 0;
  for (const number of numbers) {
    if (typeof number !== "number") {
      throw new TypeError(`Expected a number, got ${typeof number}.`);
    }
    total += number;
  }
  return total;
}
