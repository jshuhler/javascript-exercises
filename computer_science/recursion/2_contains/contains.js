// const contains = function(object,value) {
// 	if (Object.values(object).includes(value) === true) {
// 		return true
// 	}
// };

// PSEUDOCODE 
// if there is no value in the passed object, return false
// otherwise,
// 	look in the passed object to see if any of the values one level deep match the search value
// 		if any of the values match, return true and exit the function 
// 		else there is a nested object, go into that and 
// 			look in the nested object to see if any values match the search value (continue recursively as needed for more nested objects)
// 	if the function looks through the entire passed object and no match is found, return false 

// const meaningOfLifeArray = [42];
// const object = {
// 	data: {
// 		duplicate: "e",
// 		stuff: {
// 			thing: {
// 				banana: NaN,
// 				moreStuff: {
// 					something: "foo",
// 					answer: meaningOfLifeArray,
// 				},
// 			},
// 		},
// 		info: {
// 			duplicate: "e",
// 			magicNumber: 44,
// 			empty: null,
// 			},
// 		},
// 	};
  
const contains = function(obj,value) {
	console.log(Object.keys(obj))
	console.log(Object.values(obj))
	console.log(value)
	console.log(Object.values(obj).length)
	
	// if the array of values has no length
	if (Object.values(obj).length === 0) {
		console.log("false")
		return false
	}
	
	if (
		Object.values(obj)[0] === value ||
		(Object.values(obj)[0] === NaN &&
		value === NaN)
	) {
		console.log("true")
		return true
	}
	console.log("didn't hit an if statement")
};

// contains(object,"e")

// Do not edit below this line
module.exports = contains;
