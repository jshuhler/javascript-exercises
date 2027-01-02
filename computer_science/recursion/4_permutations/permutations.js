const permutations = function(array) {
    let outputArray = [];
    if (array.length < 1) {
        return array
    } else {
        for (let i = 0; i < array.length; i++) {
            const workingArray = array.slice();
            const nestedWorkingArray = workingArray.slice()
            // let removedElement = array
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
    console.log("outputArray: ",outputArray) 
    return outputArray;
};

// permutations([1])
permutations([1, 2])

// Do not edit below this line
// module.exports = permutations;