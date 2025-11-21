const error_handler = require("../../utils/express_validator/error_handler");
const body_string_validation = require("../../utils/express_validator/body/validate_string");

const middleware = [
  body_string_validation({ key: "name", min: 1, max: 100 }),
  error_handler(),
];

module.exports = middleware;
