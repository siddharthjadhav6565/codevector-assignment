require("dotenv").config();

const express = require("express");
const productsRoute = require("./routes/products");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");
const app = express();

app.use(express.json());

app.get("/", (_, res) => {
  res.json({
    status: "ok",
  });
});

app.get("/health", (_, res) => {
  res.status(200).json({
    status: "healthy"
  });
});

app.use(
  "/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

app.use("/products", productsRoute);

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running");
});