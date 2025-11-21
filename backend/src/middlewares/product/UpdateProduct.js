const error_handler = require("../../utils/express_validator/error_handler");
const param_integer_validation = require("../../utils/express_validator/param/validate_integer");
const body_string_validation = require("../../utils/express_validator/body/validate_string");
const body_integer_validation = require("../../utils/express_validator/body/validate_integer");
const body_float_validation = require("../../utils/express_validator/body/validate_float");

const middleware = [
  param_integer_validation({ key: "id" }),
  body_string_validation({ key: "title", min: 3, max: 100 }),
  body_float_validation({ key: "price", min: 1, max: 999999 }),
  body_string_validation({ key: "description", min: 3, max: 400 }),
  body_string_validation({ key: "image", is_url: true }),
  body_integer_validation({ key: "category_id", min: 1 }),
  error_handler(),
];

module.exports = middleware;
