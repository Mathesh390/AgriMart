let products = [
  {
    id: 1,
    productName: "Tomato",
    category: "Vegetable",
    price: 50,
    quantity: 100,
  },
];

const Product = {
  getAll() {
    return products;
  },

  add(product) {
    const newProduct = {
      id: products.length + 1,
      productName: product.productName,
      category: product.category,
      price: product.price,
      quantity: product.quantity,
    };

    products.push(newProduct);
    return newProduct;
  },
};

export default Product;
