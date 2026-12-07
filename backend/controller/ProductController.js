import Product from "../model/Product.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

export const getProducts = async (
  req,
  res
) => {
  try {
    const products =
      await Product.find();

    res.json(products);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const createProduct =
  async (req, res) => {
    try {
      const uploadResult =
        await new Promise(
          (resolve, reject) => {
            const stream =
              cloudinary.uploader.upload_stream(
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

            streamifier
              .createReadStream(
                req.file.buffer
              )
              .pipe(stream);
          }
        );

      const product =
        await Product.create({
          productName:
            req.body.productName,

          category:
            req.body.category,

          price:
            req.body.price,

          quantity:
            req.body.quantity,

          imageUrl:
            uploadResult.secure_url,
        });

      res.status(201).json(product);
    } catch (err) {
      res.status(500).json({
        message: err.message,
      });
    }
  };

export const updateProduct =
  async (req, res) => {
    try {
      const product =
        await Product.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            returnDocument:
              "after",
          }
        );

      res.json(product);
    } catch (err) {
      res.status(500).json({
        message: err.message,
      });
    }
  };

export const deleteProduct =
  async (req, res) => {
    try {
      await Product.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message:
          "Product deleted successfully",
      });
    } catch (err) {
      res.status(500).json({
        message: err.message,
      });
    }
  };