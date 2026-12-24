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

    let count = 0
    if (typeof arr != "object") {
        return
    }
    // if (arr === null) {
    //     return
    // }
    let values = Object.values(arr)
    for (const element of values) {
        if (Number.isInteger(element)) {
            count += 1
        } else if (typeof(element) === "object" && element !== null) {
            count += totalIntegers(element)
        }
    }
    console.log(count)
    return count
};

// totalIntegers([NaN, [[{}], 555 ], '444', [], 74.0, undefined, [[() => {}], [4], Infinity, [[[], -44.0], [null, '-4'], NaN [[]], 6]], () => {}, [[], [-Infinity, ['4'], [4.7, -46.7], NaN]]])
// totalIntegers([null,'-4'])

// Do not edit below this line
module.exports = totalIntegers;