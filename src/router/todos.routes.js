const {Router} = require("express");
const todoController = require("../controller/todos.controller");
const todoValidator = require("../utils/todo.validator");


const todoRouter = Router();

todoRouter.get("/all", todoController.GET_TODOS);

todoRouter.route("/:id")
.put(todoController.UPDATE_TODO)
.delete(todoController.DELETE_TODO)
.get(todoController.GET_TODO);

todoRouter.post("/create", todoValidator, todoController.CREATE_TODO);

module.exports = todoRouter
