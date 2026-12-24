const totalIntegers = function(arr) {
    let count = 0
    if (typeof arr != "object") {
        return
    }
    let values = Object.values(arr)
    for (const element of values) {
        if (Number.isInteger(element)) {
            count += 1
        } else if (typeof(element) === "object" && element !== null) {
            count += totalIntegers(element)
        }
    }
    return count
};

// Do not edit below this line
module.exports = totalIntegers;