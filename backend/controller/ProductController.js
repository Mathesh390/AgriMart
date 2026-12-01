import Product from "../model/Product.js";

export const getProducts = (req, res, next) => {
  try {
    const products = Product.getAll();
    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const addProduct = (req, res, next) => {
  try {
    const product = Product.add(req.body);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};
