const validateSchema = (
  req,
  res,
  next
) => {
  const {
    productName,
    category,
    price,
    quantity,
  } = req.body;

  if (
    !productName ||
    !category ||
    !price ||
    !quantity
  ) {
    return res.status(400).json({
      message:
        "Product Name, Category, Price and Quantity are required",
    });
  }

  if (
    Number(price) < 1 ||
    Number(quantity) < 1
  ) {
    return res.status(400).json({
      message:
        "Price and Quantity must be greater than zero",
    });
  }

  req.body.productName =
    productName.trim();

  req.body.category =
    category.trim();

  next();
};

export default validateSchema;