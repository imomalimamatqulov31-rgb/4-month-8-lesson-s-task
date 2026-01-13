require("dotenv").config();
const express = require("express");
const productRouter = require("./router/products.routes");
const todoRouter = require("./router/todos.routes");



const app = express();
app.use(express.json());

app.use("/api/products", productRouter);
app.use("/api/todos", todoRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))
