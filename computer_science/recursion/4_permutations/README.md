# Exercise 4 - permutations

Write a function that takes in an empty array or an input array of consecutive positive integers, starting at 1, and returns an array of all possible permutations of the original array.

The integers will not repeat.

```javascript
permutations([1, 2, 3]); // [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
// An empty set has a single permutation, 0! = 1
permutations([]); // [[]]
```
# Notes
Base Case
- Set containing 1 number is just that array

Ideas
- Look at array methods, see if there is something that can shuffle an array, or rotate it when keeping some number of elements of the array static (ie: keeping the 1 in the 0th index of [1, 2, 3] so the 2 and 3 swap in some other version.)
    - copyWithin()
    - shift() & splice()

Psudeocode
- Receive array as argument
- if Array length === 0, return that empty array
- otherwise, loop through the array
    - remove the first index, hold on the side
    - if what is left is an array, call the function on it
    - push the held first element back into the array
    - push that array back into the outputArray
    
