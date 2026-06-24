const express = require("express");
const productRoute = require("./routes/product.route.js");
const userRoute = require("./routes/user.route.js");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/api/products", productRoute);
app.use("/users", userRoute);

app.get("/", (req, res) => {
  res.send("Hello from Node API Server");
});

module.exports = app;
