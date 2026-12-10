import Order from "../model/Order.js";
import Product from "../model/Product.js";
import User from "../model/User.js";

export const createOrder = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const qty = Number(quantity);

    if (!productId || !qty || qty < 1) {
      return res.status(400).json({
        message: "Product and valid quantity are required",
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.quantity < qty) {
      return res.status(400).json({
        message: `Only ${product.quantity} kg available in stock`,
      });
    }

    const customer = await User.findById(req.user.id).select("name district location");

    product.quantity -= qty;
    await product.save();

    const order = await Order.create({
      customerId: req.user.id,
      customerName: customer?.name || "Customer",
      customerDistrict: customer?.district || customer?.location || "Tamil Nadu",
      productId: product._id,
      productName: product.productName,
      farmerName: product.farmerName || "AgriMart Farmer",
      quantity: qty,
      totalPrice: Number(product.price) * qty,
      status: "Order Placed",
    });

    res.status(201).json({
      message: `Order placed for ${qty} kg of ${product.productName}`,
      order,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const isFarmer = req.user.role === "farmer" || req.user.role === "admin";
    const filter = isFarmer ? {} : { customerId: req.user.id };

    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["Order Placed", "Packed", "Ready for Delivery", "Delivered"];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid order status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { returnDocument: "after" }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
