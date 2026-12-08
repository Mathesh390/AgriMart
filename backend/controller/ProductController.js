import Product from "../model/Product.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";
import { writeAuditLog, writeErrorLog } from "../config/logger.js";

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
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

    const product = await Product.create({
      productName: req.body.productName,
      category: req.body.category,
      price: req.body.price,
      quantity: req.body.quantity,
      imageUrl: uploadResult.secure_url,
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
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        returnDocument: "after",
      }
    );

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