const error_handler = require("../../utils/express_validator/error_handler");
const param_integer_validation = require("../../utils/express_validator/param/validate_integer");

const middleware = [
  param_integer_validation({ key: "id" }),
  error_handler(),
];

module.exports = middleware;
