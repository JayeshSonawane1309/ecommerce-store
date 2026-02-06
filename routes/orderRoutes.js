const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

// ===== Login Guard =====
function isLoggedIn(req, res, next) {
  if (!req.session.user) {
    return res.redirect("/login");
  }
  next();
}

// ===== Add to Cart =====
router.post("/add-to-cart", (req, res) => {
  const {id, name, price} = req.body;

  if (!req.session.cart) {
    req.session.cart = [];
  }

  // Check if product already in cart
  const existingItem = req.session.cart.find((item) => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    req.session.cart.push({
      id,
      name,
      price: Number(price),
      quantity: 1,
    });
  }

  res.redirect("/cart");
});

// ===== View Cart =====
router.get("/cart", (req, res) => {
  const cart = req.session.cart || [];

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  res.render("cart", {cart, total});
});

router.post("/place-order", async (req, res) => {
  const cart = req.session.cart || [];

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const order = await Order.create({
    userId: req.session.user._id,
    items: cart,
    total,
  });

  req.session.cart = [];

  res.redirect(`/order-success/${order._id}`);
});

// Increase quantity
router.get("/inc/:id", (req, res) => {
  const item = req.session.cart.find((p) => p.id === req.params.id);

  if (item) item.quantity += 1;

  res.redirect("/cart");
});

// Decrease quantity
router.get("/dec/:id", (req, res) => {
  const item = req.session.cart.find((p) => p.id === req.params.id);

  if (item && item.quantity > 1) {
    item.quantity -= 1;
  }

  res.redirect("/cart");
});

router.get("/remove/:id", (req, res) => {
  req.session.cart = req.session.cart.filter((p) => p.id !== req.params.id);

  res.redirect("/cart");
});

router.get("/order-success/:id", async (req, res) => {
  const order = await Order.findById(req.params.id);

  res.render("orderSuccess", {
    order,
  });
});

router.get("/my-orders", async (req, res) => {
  const orders = await Order.find({
    userId: req.session.user._id,
  });

  res.render("orders", {orders});
});

module.exports = router;
