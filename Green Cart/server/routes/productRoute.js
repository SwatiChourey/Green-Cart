import express from "express";
import {
  addProduct,
  productById,
  productList,
  changeStock,
} from "../controllers/ProductController.js";
import { upload } from "../configs/multer.js";
import authSeller from "../middleware/authSeller.js";

const productRouter = express.Router();


productRouter.post("/add", upload.array(["Images"]), authSeller, addProduct);

productRouter.get("/id", productById);

// List all products
productRouter.get("/list", productList);

// Update stock (authenticated seller only)
productRouter.post("/stock", authSeller, changeStock);

export default productRouter;
