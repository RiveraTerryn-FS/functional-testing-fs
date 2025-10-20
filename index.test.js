const {
  InvalidTypeArrayError,InvalidTypeStringError,EmptyValueError, EmptyArrayError,NumericOnlyError
} = require('./errors');
const { countVowels, findMax, sumOfArray, reverseString } = require('./utils');
describe('Test sumOfArray()', () => {
    test.each([
        [[1,2,3,4], 10],
        [[-2,2], 0],
        [[2,3,-10], -5],
        [['-0','01','0.1999', -10,39,'000001'],31.1999],
        [[0,0,'00',0.00000], 0]
    ])('returns sum of array: %s = %d', (e, expected) => {
        expect(sumOfArray(e)).toBe(expected);
    });
    test('Throws invalid type', () => {
        expect(() => sumOfArray("Throw")).toThrow(InvalidTypeArrayError);
        expect(() => sumOfArray(-1)).toThrow(InvalidTypeArrayError);
        expect(() => sumOfArray(true)).toThrow(InvalidTypeArrayError);
    });
    test('Throws invalid not numeric', () => {
        expect(() => sumOfArray(['test',0])).toThrow(NumericOnlyError);
        expect(() => sumOfArray([false,true])).toThrow(NumericOnlyError);
    });
    test('Throws invalid empty array', () => {
        expect(() => sumOfArray([])).toThrow(EmptyArrayError);
    });
});
describe('Test CountVowles()', () => {
    test.each([
        ['Hello', 2],
        ['World', 1],
        ['This is a test!', 4],
        ['BBCCDD', 0],
        ['123456', 0]
    ])('returns vowel count: %s = %d', (e, expected) => {
        expect(countVowels(e)).toBe(expected);
    });
    test('Throws invalid type', () => {
        expect(() => countVowels(-1)).toThrow(InvalidTypeStringError);
        expect(() => countVowels([])).toThrow(InvalidTypeStringError);
        expect(() => countVowels()).toThrow(InvalidTypeStringError);
    });
    test('Throws empty string', () => {
        expect(() => countVowels('')).toThrow(EmptyValueError);
        expect(() => countVowels('         ')).toThrow(EmptyValueError);
        expect(() => countVowels(`
            
        `
        )).toThrow(EmptyValueError);
    });
});
describe('Test findMax()', () => {
 test.each([
        [[2,3,4,5,6], 6],
        [[-1,-100,0.0002,0.02,0.10], 0.10],
        [[-100,-20,-10,-1], -1],
        [[0.01,1.1,1.10,1.40], 1.40],
        [['1','10','100','10000000000.000001','9999999999999999'],9999999999999999],
    ])('returns largest number in array: %s = %d', (e, expected) => {
        expect(findMax(e)).toBe(expected);
    });
    test('Throws invalid type', () => {
        expect(() => findMax(-1)).toThrow(InvalidTypeArrayError);
        expect(() => findMax('String')).toThrow(InvalidTypeArrayError);
        expect(() => findMax({obj: 1})).toThrow(InvalidTypeArrayError);
    });
    test('Throws invalid type', () => {
        expect(() => findMax([false, true, 'string'])).toThrow(NumericOnlyError);
    });
    test('Throws empty array', () => {
        expect(() => findMax([])).toThrow(EmptyArrayError);
    });
});
describe('Test reverseString()', () => {
    test.each([
        ['Hello', 'olleH'],
        ['World', 'dlroW'],
        ['This is a test!', '!tset a si sihT'],
        ['BBCCDD', 'DDCCBB'],
        ['123456', '654321']
    ])('returns a string in reverse: %s = %s', (e, expected) => {
        expect(reverseString(e)).toBe(expected);
    });
    test('Throws invalid type', () => {
        expect(() => reverseString(-1)).toThrow(InvalidTypeStringError);
        expect(() => reverseString([])).toThrow(InvalidTypeStringError);
        expect(() => reverseString()).toThrow(InvalidTypeStringError);
    });
    test('Throws empty string', () => {
        expect(() => reverseString('')).toThrow(EmptyValueError);
        expect(() => reverseString('         ')).toThrow(EmptyValueError);
        expect(() => reverseString(`
            
        `
        )).toThrow(EmptyValueError);
    });
});