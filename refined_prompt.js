/**
 * Converts a space-separated string to camelCase format.
 * 
 * @function toCamelCase
 * @param {string} input - The input string to convert. Should be space-separated words.
 * @returns {string} The converted camelCase string. Returns empty string if input is null.
 * @throws {Error} Throws an error if input is a number type.
 * 
 * @example
 * toCamelCase('hello world') // Returns: 'helloWorld'
 * toCamelCase('convert this string') // Returns: 'convertThisString'
 * toCamelCase(null) // Returns: ''
 * toCamelCase(123) // Throws: Error('Invalid input: numbers not allowed')
 */

/**
 * Converts a space-separated string to dot.case format.
 * 
 * @function toDotCase
 * @param {string} input - The input string to convert. Should be space-separated words.
 * @returns {string} The converted dot.case string. Returns empty string if input is null.
 * @throws {Error} Throws an error if input is a number type.
 * 
 * @example
 * toDotCase('hello world') // Returns: 'hello.world'
 * toDotCase('convert this string') // Returns: 'convert.this.string'
 * toDotCase(null) // Returns: ''
 * toDotCase(123) // Throws: Error('Invalid input: numbers not allowed')
 */
function toCamelCase(input) {
    if (input === null) {
        return '';
    }

    if (typeof input === 'number') {
        throw new Error('Invalid input: numbers not allowed');
    }

    return input
        .split(' ')
        .map((word, index) => {
            if (index === 0) {
                return word.toLowerCase();
            }
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        .join('');
}

module.exports = toCamelCase;
function toDotCase(input) {
    if (input === null) {
        return '';
    }

    if (typeof input === 'number') {
        throw new Error('Invalid input: numbers not allowed');
    }

    return input
        .split(' ')
        .map(word => word.toLowerCase())
        .join('.');
}

module.exports = { toCamelCase, toDotCase };