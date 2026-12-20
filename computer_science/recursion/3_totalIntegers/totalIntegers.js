// --- base case ---
// the `element` being evaluated out of the `values` array is an integer
//     increase `count` by one
// continue checking the next element
// if an element is an object, call `totalIntegers` on it

// --- question ---
// how do I keep the count incrementing? I know I should think about what my
// function is returning, which is something I'm struggling to pinpoint.
// is there some way to use += addition assignment on my function call or something like that?
// might need to set count somewhere in another function that increments it when called, and then returns that value
// the above might be the answer and I think that's just closure.

const totalIntegers = function(arr) {
    function (incrementCount) {
        let count = 0
        count += 1
        return count
    }
    let count = 0
    let values = Object.values(arr)
    for (const element of values) {
        console.log(typeof element)
        if (Number.isInteger(element)) {
            count += 1
        } else if (typeof(element) === "object") {
            totalIntegers(element)
        }
    }
    console.log(count)
    return count
};

// Do not edit below this line
module.exports = totalIntegers;
