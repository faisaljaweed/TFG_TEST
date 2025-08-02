import express from "express";
import {
  getProductById,
  updateProductById,
} from "../contorllers/product.controller.js";

const productrouter = express.Router();
productrouter.route("/:id").get(getProductById);
productrouter.route("/:id").put(updateProductById);

export default productrouter;
