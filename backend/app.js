const express = require("express");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

//routes
const product_route = require("./src/routes/product");
const category_route = require("./src/routes/category");

app.use("/", product_route);
app.use("/", category_route);

app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  res.status(err.status || 500);
  res.send({ error: "error" });
});

module.exports = app;
