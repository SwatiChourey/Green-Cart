import Order from "../models/Order.js";
import Product from "../models/product.js";

// place order cod :/api/order/cod
export const placeOrderCOD = async (req, res) => {
  try {
    const { userId, items, address } = req.body;
    if (!address || items.length === 0) {
      return res.json({ success: false, message: "Invalid Data" }); // ✅ Typo fixed
    }

    // calculate amount using items
    let amount = 0;
    for (const item of items) {
      const product = await Product.findById(item.product); // ✅ Typo fix: findByI → findById
      amount += product.offerPrice * item.quantity;
    }

    // add tax charge (2%)
    amount += Math.floor(amount * 0.02);

    await Order.create({
      userId,
      items,
      amount,
      address,
      paymentType: "COD",
      status: "Order Placed",         // ✅ Optional but good to keep consistent
      isPaid: false                   // ✅ Ensure `isPaid` field is handled
    });

    return res.json({ success: true, message: "Order Placed Successfully" });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getUserOrder = async (req, res) => {
  try {
    const { userId } = req.body;

    const order = await Order.find({
      userId,
      $or: [{ paymentType: 'COD' }, { isPaid: true }]
    }).populate("items.product address").sort({ createdAt: -1 });

    res.json({ success: true, order });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// get all order 
export const getAllOrder = async (req, res) => {
  try {
    const order = await Order.find({
      $or: [{ paymentType: 'COD' }, { isPaid: true }]
    }).populate("items.product address").sort({ createdAt: -1 });

    res.json({ success: true, order });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
