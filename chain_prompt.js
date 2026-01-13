/**
 * Converts a string to kebab-case format
 * @param {string} input - The string to convert
 * @returns {string} The kebab-case formatted string
 * @throws {Error} If input is null, undefined, or not a string
 */
function toKebabCase(input) {
    // Error handling for invalid inputs
    if (input === null || input === undefined) {
        throw new Error('Input cannot be null or undefined');
    }

    if (typeof input !== 'string') {
        throw new Error('Input must be a string');
    }

    if (input.length === 0) {
        throw new Error('Input cannot be an empty string');
    }

    // Convert to lowercase
    let result = input.toLowerCase();

    // Replace spaces and underscores with hyphens
    result = result.replace(/[\s_]+/g, '-');

    // Remove any leading or trailing hyphens
    result = result.trim().replace(/^-+|-+$/g, '');

    return result;
}

// Example usage:
console.log(toKebabCase('Hello World'));        // 'hello-world'
console.log(toKebabCase('hello_world'));        // 'hello-world'
console.log(toKebabCase('HelloWorld'));         // 'helloworld'
console.log(toKebabCase('Hello World_Test'));   // 'hello-world-test'