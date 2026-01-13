const { globalError, ClientError } = require("shokhijakhon-error-handler");

module.exports = (req, res, next) => {
  try {
    const product = req.body;


    if (!product.name) throw new ClientError("Product name is required", 400);
    if (product.name.length < 2) throw new ClientError("Product name is too short", 400);
    if (product.price === undefined) throw new ClientError("Product price is required", 400);
    if (typeof product.price !== "number") throw new ClientError("Product price must be a number", 400);
    if (product.price <= 0) throw new ClientError("Product price must be greater than 0", 400);
    if (!product.color)  throw new ClientError("Product color is required", 400);

    return next();
  } catch (err) {
    return globalError(err, res);
  }
};
