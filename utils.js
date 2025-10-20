const {
  InvalidTypeArrayError,
  InvalidTypeStringError,
  EmptyValueError,
  EmptyArrayError,
  NumericOnlyError
} = require('./errors');
const sumOfArray = (arr) => {
    try {
        if (!Array.isArray(arr)) throw new InvalidTypeArrayError();
        if (!arr.length) throw new EmptyArrayError();
        if (arr.some(e => isNaN(e) || typeof e === 'boolean' )) throw new NumericOnlyError();
        let n = 0;
        arr.forEach(e => {
            n += Number(e);
        });
        return n;
    } catch (err) {
        console.error(err.message);
        throw err;
    }
};
const findMax = (arr) => {
    try {
        if (!Array.isArray(arr)) throw new InvalidTypeArrayError();
        if (!arr.length) throw new EmptyArrayError();
        if (arr.some(e => isNaN(e) || typeof e === 'boolean' )) throw new NumericOnlyError();
        return Math.max(...arr);
    } catch (err) {
        console.error(err.message);
        throw err;
    }
};
const countVowels = (str) => {
    try {
        if (typeof str !== 'string') throw new InvalidTypeStringError();
        if (!str.length || !str.trim()) throw new EmptyValueError();
        const vowels = ['a', 'e', 'i', 'o', 'u', 'y'];
        let c = 0;
        for (const char of str.toLowerCase()) {
            c += vowels.includes(char) ? 1 : 0;
        }
        return c;
    } catch (err) {
        console.error(err.message);
        throw err;
    }
};
const reverseString = (str) => {
    try {
        if (typeof str !== 'string') throw new InvalidTypeStringError();
        if (!str.length || !str.trim()) throw new EmptyValueError();
        return str.split('').reverse().join('');
    } catch (err) {
        console.error(err.message);
        throw err;
    }
}
module.exports = {countVowels, findMax, sumOfArray, reverseString};