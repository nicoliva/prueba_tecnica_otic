const { validationResult } = require("express-validator");

const error_handler = () => {
  return (req, res, next) => {
    try {
      validationResult(req).throw();
      next();
    } catch (error) {
      return res.status(400).json({ errors: error.errors[0] });
    }
  };
};

module.exports = error_handler;
