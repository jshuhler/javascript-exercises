const totalIntegers = function(arr) {
    let count = 0
    let values = Object.values(arr)
    // console.log("arr: ",arr)
    // console.log("values: ",values)
    for (const element of values) {
        console.log(typeof element)
        if (Number.isInteger(element)) {
            count++
        } else if (typeof element === "object") {
            totalIntegers(element)
        }
    }
    console.log(count)
    return count
};
  
// Do not edit below this line
module.exports = totalIntegers;
