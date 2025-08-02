import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Price } from "../modals/price.modal.js";
import axios from "axios";

const BASE_API_URL = "https://fakestoreapi.com/products";

export const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(404, "Product ID is required");
  }

  const { data: productData } = await axios.get(`${BASE_API_URL}/${id}`);
  if (!productData) {
    throw new ApiError(404, "Product not found for the ID: " + id);
  }

  const priceData = await Price.findOne({ productId: id });
  console.log("Price Data", priceData);
  if (!priceData) {
    throw new ApiError(404, "Price not found for the product ID: " + id);
  }

  const response = {
    id: parseInt(id),
    title: productData.title,
    current_price: {
      value: priceData.value,
      currency_code: priceData.currency_code,
    },
  };

  res
    .status(200)
    .json(new ApiResponse(200, "Product fetched successfully", response));
});

export const updateProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { value, currency_code } = req.body;

  if (value == null) {
    throw new ApiError(404, "Price value is required");
  }

  const updatePrice = await Price.findOneAndUpdate(
    { productId: id },
    { value, currency_code: currency_code || "USD" },
    { new: true, upsert: true }
  );

  if (!updatePrice) {
    throw new ApiError(404, "Price not found for the product ID: " + id);
  }

  const response = {
    id: parseInt(id),
    current_price: {
      value: updatePrice.value,
      currency_code: updatePrice.currency_code,
    },
  };

  res
    .status(200)
    .json(new ApiResponse(200, "Price updated successfully", response));
});
