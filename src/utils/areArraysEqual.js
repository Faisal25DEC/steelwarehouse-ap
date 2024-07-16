/**
 * Compares two values for deep equality.
 *
 * @param {any} val1 - The first value to compare.
 * @param {any} val2 - The second value to compare.
 * @returns {boolean} - Returns true if values are deeply equal, false otherwise.
 */
function deepEqual(value1, value2) {
  if (value1 === value2) return true;

  if (
    typeof value1 !== "object" ||
    value1 === null ||
    typeof value2 !== "object" ||
    value2 === null
  ) {
    return false;
  }

  if (Array.isArray(value1) !== Array.isArray(value2)) {
    return false;
  }

  const keys1 = Object.keys(value1);
  const keys2 = Object.keys(value2);

  if (keys1.length !== keys2.length) return false;

  for (let key of keys1) {
    if (!keys2.includes(key) || !deepEqual(value1[key], value2[key])) {
      return false;
    }
  }

  return true;
}

/**
 * Compares two arrays for equality.
 *
 * The arrays are considered equal if they have the same length
 * and all corresponding elements are equal.
 *
 * @param {Array} array1 - The first array to compare.
 * @param {Array} array2 - The second array to compare.
 * @returns {boolean} - Returns true if arrays are equal, false otherwise.
 */
function areArraysEqual(array1, array2) {
  if (array1.length !== array2.length) {
    return false;
  }

  for (let i = 0; i < array1.length; i++) {
    if (!deepEqual(array1[i], array2[i])) {
      return false;
    }
  }
  return true;
}

export default areArraysEqual;
