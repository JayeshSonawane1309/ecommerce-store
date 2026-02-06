// ================= IMPORTS =================
const mongoose = require("mongoose");
const Product = require("../models/Product");

// ================= DB CONNECT =================
mongoose
  .connect("mongodb://127.0.0.1:27017/ecommerce")
  .then(() => {
    console.log("✅ DB Connected (Seed)");
  })
  .catch((err) => {
    console.log("❌ DB Error:", err);
  });

// ================= SEED DATA =================
const products = [
  {
    name: "iPhone 14",
    price: 80000,
    image: "/images/iphone14.jpg",
    description: "Apple smartphone",
  },
  {
    name: "Nike Shoes",
    price: 5000,
    image: "/images/nike-shoes.jpg",
    description: "Running shoes",
  },
  {
    name: "Laptop",
    price: 60000,
    image: "/images/laptop.jpg",
    description: "Gaming laptop",
  },
  {
    name: "T-Shirt",
    price: 1200,
    image: "/images/tshirt.jpg",
    description: "Cotton wear",
  },
  {
    name: "Watch",
    price: 3500,
    image: "/images/watch.jpg",
    description: "Luxury watch",
  },
];

// ================= INSERT =================
async function seedDB() {
  await Product.deleteMany({});
  await Product.insertMany(products);

  console.log("🌱 Seed Data Inserted");

  process.exit();
}

seedDB();
