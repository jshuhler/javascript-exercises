// OLD, OUT OF DATE PSEUDOCODE 
// if there is no value in the passed object, return false
// otherwise,
// 	look in the passed object to see if any of the values one level deep match the search value
// 		if any of the values match, return true and exit the function 
// 		else there is a nested object, go into that and 
// 			look in the nested object to see if any values match the search value (continue recursively as needed for more nested objects)
// 	if the function looks through the entire passed object and no match is found, return false 

// BETTER PSEUDOCODE
// if the searched value is in the first level of the passed object, return true
// 	otherwise, if there is an object nested in the original object, call the function on that object again recursively
// 	if there are no more nested objects and the value has not been found, return false

// current iteration of function
const contains = function(obj,value) {
	let solved = false
	let values = Object.values(obj)
	for (const element of values) {
		if (element === value || Object.is(element,value)) {
			return true
		// } else if (contains(element,value) === true) {
		// 	return true
		} else if (typeof(element) === "object" && contains(element,value) === true) {
			return true
		// } else {
		// 	return false
		}


		// // if the value is an object, the function is called again on that object
		// if (typeof(element) === "object") {
		// 	contains(element,value)
		// // if the element is present in the current array created by Object.values() (including NaN)
		// } else if (element === value || Object.is(element,value)) {
		// 	let solved = true
		// 	return solved
		// }
	} return false
	// if (solved === true) {
	// 	console.log("true")
	// 	return true
	// } else if (solved === false) {
	// 	console.log("false")
	// 	return false
	// }
}

// const object = { property1: "foo", property2: "bar" }
// contains(object, "bar")


// previous try, renamed to contains2 to keep for ideas as needed.
const contains2 = function(obj,value) {	
	// if the array of values has no length
	if (Object.values(obj).length === 0) {
		console.log("false")
		return false
	}
	// 
	if (Object.values(obj)[0] === value ||
		(Object.values(obj)[0] === NaN &&
		value === NaN)
	){
		console.log("true")
		return true
	}
};

// Do not edit below this line
module.exports = contains;
