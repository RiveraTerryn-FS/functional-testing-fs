class InvalidTypeArrayError extends Error {
    constructor() {
        super("A type of array must be passed");
        this.name = "InvalidTypeArrayError";
    }
}
class InvalidTypeStringError extends Error {
    constructor() {
        super("A type of string must be passed");
        this.name = "InvalidTypeStringError";
    }
}
class EmptyValueError extends Error {
    constructor() {
        super("Cannot use an empty string");
        this.name = "EmptyValueError";
    }
}
class EmptyArrayError extends Error {
    constructor() {
        super("Cannot use an empty array");
        this.name = "EmptyArrayError";
    }
}
class NumericOnlyError extends Error {
    constructor() {
        super("Array must contain only numbers");
        this.name = "NumericOnlyError";
    }
}
module.exports = {
    InvalidTypeArrayError,
    InvalidTypeStringError,
    EmptyValueError,
    EmptyArrayError,
    NumericOnlyError
};