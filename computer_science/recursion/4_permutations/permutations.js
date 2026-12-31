const permutations = function(array) {
    let outputArray = [];
    console.log("array length: ",array.length)
    if (array.length < 1) {
        outputArray.push(array)
    } else {
        // remove the first element, if the remaining array has 2 or more elements, call the function on it again
        let workingArray = [];
        for (let i = 0; i < array.length; i++) {
            console.log("i: ",i)
            console.log("array[i]: ",array[i])
            let firstElement = array.shift();
            console.log("firstElement: ",firstElement)
            console.log("array after shift: ",array)
            permutations(array)
            // outputArray.push(perm[i].splice(0,0,firstElement));
            outputArray.push(firstElement)
        }
    }
    console.log(outputArray)
    return outputArray;
};

// const permutations = function(array) {
//     let outputArray = [];
//     for (let i = 0; i < array.length; i++) {
//         let firstElement = array.shift();
//         if (array.length < 1) {
//             outputArray.splice(0,0,firstElement)
//             outputArray.push(array)
//         } else { 
//             permutations(array)
//         }
//     }
//     return outputArray
// }

// permutations([1])
// permutations([1, 2])

// Do not edit below this line
module.exports = permutations;