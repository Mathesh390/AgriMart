import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: true,
    trim: true,
  },

  category: {
    type: String,
    required: true,
    trim: true,
  },

  price: {
    type: Number,
    required: true,
    min: 1,
  },

  quantity: {
    type: Number,
    required: true,
    min: 1,
  },

  imageUrl: {
    type: String,
    required: true,
  },
});

const Product = mongoose.model(
  "Product",
  productSchema
);

export default Product;