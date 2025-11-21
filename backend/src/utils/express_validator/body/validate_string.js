const { body } = require("express-validator");

const validation = ({ key, optional = false, min = 1, max, is_url = false }) => {
	let base = body(`${key}`);
	if (optional) base.optional();
	if (!optional) base.notEmpty().withMessage(`${key} is required`);
	base.isString().withMessage(`${key} must be a string`).trim();

	if (!optional) base.notEmpty().withMessage(`${key} cannot be empty`);
	if (min) base.isLength({ min }).withMessage(`${key} must have at least ${min} characters`);
	if (max) base.isLength({ max }).withMessage(`${key} must have no more than ${max} characters`);
	if (is_url) base = base.isURL().withMessage(`${key} must be a valid URL`);
	return base;
};

module.exports = validation;
