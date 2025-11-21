const { body } = require("express-validator");

const validation = ({ key, optional = false, min, max }) => {
	let base = body(key);
	if (optional) base = base.optional();
	let floatConfig = {};
	if (min !== undefined) floatConfig.min = min;
	if (max !== undefined) floatConfig.max = max;
	base = base
		.isFloat(floatConfig)
		.withMessage(`${key} must be a float`)
		.notEmpty()
		.withMessage(`${key} cannot be empty`);

	return base;
};

module.exports = validation;
