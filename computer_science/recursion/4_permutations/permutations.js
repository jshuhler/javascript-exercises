const permutations = function(array) {
    let outputArray = [];
    if (array.length < 1) {
        outputArray.push(array)
    } else {
        const workingArray = array.slice();
        for (let i = 0; i < array.length; i++) {
            // let removedElement = array
            const nestedWorkingArray = workingArray.slice()
            let removedElement = workingArray 
                .splice(i,1)
                .shift();
            // let perm = permutations(array)
            let perm = permutations(workingArray) 
            console.log("perm: ",perm)
            perm.splice(0,0,removedElement)
            outputArray.push(perm)
        }
    }
    console.log(outputArray) 
    return outputArray;
};

// permutations([1])
permutations([1, 2])

// Do not edit below this line
// module.exports = permutations;