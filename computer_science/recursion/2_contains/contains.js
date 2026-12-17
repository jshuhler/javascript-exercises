const contains = function(obj,value) {
	let values = Object.values(obj)
	for (const element of values) {
		if (element === value || Object.is(element,value)) {
			return true
		} else if (typeof(element) === "object" && contains(element,value) === true) {
			return true
		};
	};
	return false
};

// Do not edit below this line
module.exports = contains;
