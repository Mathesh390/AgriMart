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
    min: 0,
  },

  imageUrl: {
    type: String,
    default: "",
  },

  farmerName: {
    type: String,
    default: "AgriMart Farmer",
  },

  farmerLocation: {
    type: String,
    default: "Tamil Nadu",
  },
});

const Product = mongoose.model(
  "Product",
  productSchema
);

export default Product;