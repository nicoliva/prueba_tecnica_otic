const { param } = require("express-validator");

const validation = ({ key, optional = false, min, max }) => {
	let base = param(key);
	if (optional) base = base.optional();
	let intConfiguration = {};
	if (min) intConfiguration = { ...intConfiguration, min };
	if (max) intConfiguration = { ...intConfiguration, max };
	base = base
		.isInt(intConfiguration)
		.withMessage(`${key} must be a integer`)
		.notEmpty()
		.withMessage(`${key} cannot be empty`);

	return base;
};

module.exports = validation;