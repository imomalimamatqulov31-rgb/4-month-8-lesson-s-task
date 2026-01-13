const { globalError, ClientError } = require("shokhijakhon-error-handler");

module.exports = (req, res, next) => {
  try {
    const todo = req.body;


    if (!todo.title) throw new ClientError("todo title is required! Baraka topgur", 400);
    if (todo.title.length < 2) throw new ClientError("todo title is too short", 400);
    if(!todo.description) throw new ClientError("todo description is required", 400);
    return next();
  } catch (err) {
    return globalError(err, res);
  }
};