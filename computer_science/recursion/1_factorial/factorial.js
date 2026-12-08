const factorial = function(n) {
    if (n === 0) {
        return 1
    } else if (n < 0) {
        return undefined
    } else if (n % 1 !== 0) {
        return undefined
    } else if (n.isInteger === false) {
        return undefined
    } else if (typeof(n) === "string") {
        return undefined
    } else if (typeof(n) === "object") {
        return undefined
    } else {
        return (n * factorial(n-1))
    };
};

const factorialLoop = function(n) {
    let total = 1
    for (let i = n; i > 0; i--) {
        total *= i
    }
    console.log(total)
}

// Do not edit below this line
module.exports = factorial;