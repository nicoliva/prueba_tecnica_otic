const express = require("express");
const router = express.Router();

// middlewares
const CreateCategoryMiddleware = require("../middlewares/category/CreateCategory");

// controllers
const ObtainCategoryController = require("../controllers/category/ObtainCategory");
const CreateCategoryController = require("../controllers/category/CreateCategory");

// definition
router.get("/category", ObtainCategoryController);
router.post("/category", CreateCategoryMiddleware, CreateCategoryController);

module.exports = router;