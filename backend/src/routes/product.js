const express = require("express");
const router = express.Router();

// middlewares
const CreateProductsMiddleware = require("../middlewares/product/CreateProduct");
const UpdateProducstMiddleware = require("../middlewares/product/UpdateProduct");
const DeleteProductsMiddleware = require("../middlewares/product/DeleteProduct");

// controllers
const ObtainProductsController = require("../controllers/product/ObtainProducts");
const CreateProductsController = require("../controllers/product/CreateProduct");
const UpdateProductsController = require("../controllers/product/UpdateProduct");
const DeleteProductsController = require("../controllers/product/DeleteProduct");

// definition
router.get("/products", ObtainProductsController);
router.post("/products", CreateProductsMiddleware, CreateProductsController);
router.put("/products/:id", UpdateProducstMiddleware, UpdateProductsController);
router.delete("/products/:id", DeleteProductsMiddleware, DeleteProductsController);

module.exports = router;
