const permutations = function(array) {
    let outputArray = [];
    console.log("array length: ",array.length)
    if (array.length <= 1) {
        outputArray.push(array)
    } else {
        let workingArray = [];
        for (element of array) {
            console.log(element)
        }
    }
    console.log(outputArray)
    return outputArray;
};

// permutations([1])
permutations([1, 2])

// Do not edit below this line
// module.exports = permutations;
