const express = require("express");
const router = express.Router();

const {
  checkout,
  getMyOrders,
  getOrderById,
} = require("../controlles/orderController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.post("/checkout", checkout);
router.get("/", getMyOrders);
router.get("/:id", getOrderById);

module.exports = router;
