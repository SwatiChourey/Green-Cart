import express from "express";
import authUser from "../middleware/authUser.js";
import { getAllOrder, getUserOrder, placeOrderCOD } from "../controllers/orderController.js";
import authSeller from "../middleware/authSeller.js";

const orderRouter = express.Router();

orderRouter.post('/cod', authUser, placeOrderCOD);
orderRouter.get('/user', authUser, getUserOrder);
orderRouter.get('/cod', authSeller, getAllOrder);

export default orderRouter;
