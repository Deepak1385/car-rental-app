import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  await Order.create(req.body);
  res.json({ message: "Booking stored successfully" });
};
