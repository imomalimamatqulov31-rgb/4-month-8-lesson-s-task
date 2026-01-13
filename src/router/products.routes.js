const { Router } = require("express");
const productController = require("../controller/products.controller");
const productValidator = require("../utils/product.validator");

const productRouter = Router();



productRouter.get("/all", productController.GET_PRODUCTS);

productRouter.route("/:id")
.put(productController.UPDATE_PRODUCT)
.delete(productController.DELETE_PRODUCT)
.get(productController.GET_PRODUCT);

productRouter.post("/create", productValidator, productController.CREATE_PRODUCT);

module.exports = productRouter;

