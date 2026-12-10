import Product from "../model/Product.js";
import User from "../model/User.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";
import { writeAuditLog, writeErrorLog } from "../config/logger.js";

const makeProductImage = (label, bgColor) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260"><rect width="400" height="260" fill="${bgColor}"/><circle cx="200" cy="110" r="52" fill="rgba(255,255,255,0.25)"/><text x="200" y="120" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="22" font-weight="bold">${label}</text><text x="200" y="215" dominant-baseline="middle" text-anchor="middle" fill="rgba(255,255,255,0.9)" font-family="sans-serif" font-size="14">AgriMart Fresh</text></svg>`
  )}`;

const DEFAULT_PRODUCTS = [
  { productName: "Fresh Tomatoes", category: "Vegetable", price: 45, quantity: 120, imageUrl: makeProductImage("Tomatoes", "#dc2626") },
  { productName: "Red Onions", category: "Vegetable", price: 60, quantity: 95, imageUrl: makeProductImage("Red Onions", "#9333ea") },
  { productName: "Organic Potatoes", category: "Vegetable", price: 35, quantity: 150, imageUrl: makeProductImage("Potatoes", "#b45309") },
  { productName: "Sweet Carrots", category: "Vegetable", price: 55, quantity: 80, imageUrl: makeProductImage("Carrots", "#ea580c") },
  { productName: "Green Spinach", category: "Vegetable", price: 30, quantity: 60, imageUrl: makeProductImage("Spinach", "#16a34a") },
  { productName: "Alphonso Mangoes", category: "Fruit", price: 180, quantity: 50, imageUrl: makeProductImage("Mangoes", "#d97706") },
  { productName: "Robusta Bananas", category: "Fruit", price: 50, quantity: 110, imageUrl: makeProductImage("Bananas", "#ca8a04") },
  { productName: "Shimla Apples", category: "Fruit", price: 160, quantity: 70, imageUrl: makeProductImage("Apples", "#e11d48") },
  { productName: "Basmati Rice", category: "Grain", price: 95, quantity: 200, imageUrl: makeProductImage("Basmati Rice", "#0d9488") },
  { productName: "Whole Wheat", category: "Grain", price: 48, quantity: 180, imageUrl: makeProductImage("Whole Wheat", "#a16207") },
  { productName: "Salem Turmeric", category: "Spice", price: 220, quantity: 40, imageUrl: makeProductImage("Turmeric", "#eab308") },
  { productName: "Wild Forest Honey", category: "Organic", price: 320, quantity: 35, imageUrl: makeProductImage("Forest Honey", "#d97706") },
];

export const getProducts = async (req, res) => {
  try {
    let products = await Product.find();
    if (products.length < 10) {
      const existingNames = new Set(products.map((p) => p.productName));
      const toInsert = DEFAULT_PRODUCTS.filter(
        (item) => !existingNames.has(item.productName)
      );
      if (toInsert.length > 0) {
        await Product.insertMany(toInsert);
        products = await Product.find();
      }
    }
    res.json(products);
  } catch (err) {
    writeErrorLog("GET_PRODUCTS_ERROR", { error: err.message });
    res.status(500).json({
      message: err.message,
    });
  }
};

export const createProduct = async (req, res) => {
  try {
    let imageUrl = req.body.imageUrl || "";

    if (req.file) {
      try {
        const uploadResult = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              folder: "agrimart",
            },
            (error, result) => {
              if (error) {
                reject(error);
              } else {
                resolve(result);
              }
            }
          );

          streamifier.createReadStream(req.file.buffer).pipe(stream);
        });

        imageUrl = uploadResult.secure_url;
      } catch (uploadErr) {
        console.error("Cloudinary upload failed, using base64 fallback:", uploadErr.message);
        imageUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
      }
    }

    let farmerName = req.body.farmerName || "AgriMart Farmer";
    let farmerLocation = req.body.farmerLocation || "Tamil Nadu";

    if (req.user?.id) {
      const farmer = await User.findById(req.user.id).select("name location district");
      if (farmer) {
        farmerName = farmer.name || farmerName;
        farmerLocation = farmer.district || farmer.location || farmerLocation;
      }
    }

    const product = await Product.create({
      productName: req.body.productName,
      category: req.body.category,
      price: req.body.price,
      quantity: req.body.quantity,
      imageUrl,
      farmerName,
      farmerLocation,
    });

    writeAuditLog("PRODUCT_CREATED", {
      productId: product._id,
      productName: product.productName,
      quantity: product.quantity,
      userId: req.user?.id || null,
    });

    const io = req.app.get("io");
    if (io) {
      io.emit("activity:new", {
        id: Date.now(),
        text: `Product added: ${product.productName} (${product.quantity})`,
        time: new Date().toLocaleTimeString(),
      });
    }

    res.status(201).json(product);
  } catch (err) {
    writeErrorLog("PRODUCT_CREATE_ERROR", { error: err.message });
    res.status(500).json({
      message: err.message,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (req.file) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "agrimart",
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          }
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

      updateData.imageUrl = uploadResult.secure_url;
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        returnDocument: "after",
      }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    writeAuditLog("PRODUCT_UPDATED", {
      productId: req.params.id,
      productName: product?.productName,
      userId: req.user?.id || null,
    });

    const io = req.app.get("io");
    if (io && product) {
      io.emit("activity:new", {
        id: Date.now(),
        text: `Product updated: ${product.productName}`,
        time: new Date().toLocaleTimeString(),
      });
    }

    res.json(product);
  } catch (err) {
    writeErrorLog("PRODUCT_UPDATE_ERROR", {
      productId: req.params.id,
      error: err.message,
    });
    res.status(500).json({
      message: err.message,
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);

    writeAuditLog("PRODUCT_DELETED", {
      productId: req.params.id,
      productName: deleted?.productName,
      userId: req.user?.id || null,
    });

    const io = req.app.get("io");
    if (io) {
      io.emit("activity:new", {
        id: Date.now(),
        text: `Product deleted: ${deleted?.productName || req.params.id}`,
        time: new Date().toLocaleTimeString(),
      });
    }

    res.json({
      message: "Product deleted successfully",
    });
  } catch (err) {
    writeErrorLog("PRODUCT_DELETE_ERROR", {
      productId: req.params.id,
      error: err.message,
    });
    res.status(500).json({
      message: err.message,
    });
  }
};

export const purchaseProduct = async (req, res) => {
  try {
    const qty = Number(req.body.quantity);

    if (!qty || qty < 1) {
      return res.status(400).json({
        message: "Please enter a valid quantity (at least 1)",
      });
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    if (product.quantity < qty) {
      return res.status(400).json({
        message: `Only ${product.quantity} kg available in stock`,
      });
    }

    product.quantity -= qty;
    await product.save();

    writeAuditLog("PRODUCT_PURCHASED", {
      productId: product._id,
      productName: product.productName,
      purchasedQuantity: qty,
      remainingQuantity: product.quantity,
      userId: req.user?.id || null,
    });

    const io = req.app.get("io");
    if (io) {
      io.emit("activity:new", {
        id: Date.now(),
        text: `Purchased ${qty} kg of ${product.productName}`,
        time: new Date().toLocaleTimeString(),
      });
    }

    res.json({
      message: `Purchased ${qty} kg of ${product.productName}`,
      product,
    });
  } catch (err) {
    writeErrorLog("PRODUCT_PURCHASE_ERROR", {
      productId: req.params.id,
      error: err.message,
    });
    res.status(500).json({
      message: err.message,
    });
  }
};