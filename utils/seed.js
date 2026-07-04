const mongoose = require("mongoose");
const dotenv = require("dotenv");

const User = require("../models/userModel");
const Category = require("../models/categoryModel");
const Product = require("../models/product");
const Cart = require("../models/cartModel");
const Order = require("../models/orderModel");

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    await Promise.all([
      User.deleteMany(),
      Category.deleteMany(),
      Product.deleteMany(),
      Cart.deleteMany(),
      Order.deleteMany(),
    ]);
    console.log("Old data cleared");

    const categories = await Category.insertMany([
      { name: "Laptops" },
      { name: "Phones" },
      { name: "Accessories" },
    ]);
    console.log(`${categories.length} categories created`);

    const [laptops, phones, accessories] = categories;

    const products = await Product.insertMany([
      {
        name: "MacBook Pro",
        description: "Powerful laptop for developers",
        price: 5000,
        stock: 10,
        image: "",
        category: laptops._id,
      },
      {
        name: "Dell XPS 15",
        description: "Slim and lightweight laptop",
        price: 4200,
        stock: 8,
        image: "",
        category: laptops._id,
      },
      {
        name: "iPhone 15",
        description: "Latest Apple smartphone",
        price: 3000,
        stock: 15,
        image: "",
        category: phones._id,
      },
      {
        name: "Samsung Galaxy S24",
        description: "Android flagship phone",
        price: 2800,
        stock: 12,
        image: "",
        category: phones._id,
      },
      {
        name: "AirPods Pro",
        description: "Wireless noise cancelling earbuds",
        price: 500,
        stock: 20,
        image: "",
        category: accessories._id,
      },
      {
        name: "USB-C Hub",
        description: "Multi-port adapter for laptops",
        price: 150,
        stock: 30,
        image: "",
        category: accessories._id,
      },
    ]);
    console.log(`${products.length} products created`);

    const [macbook, dell, iphone, samsung, airpods, hub] = products;

    const users = await User.create([
      {
        name: "Ahmed",
        email: "ahmed@test.com",
        password: "123456",
      },
      {
        name: "Sara",
        email: "sara@test.com",
        password: "123456",
      },
    ]);
    console.log(`${users.length} users created`);

    const [ahmed, sara] = users;

    const carts = await Cart.insertMany([
      {
        user: ahmed._id,
        items: [
          { product: macbook._id, quantity: 1 },
          { product: airpods._id, quantity: 2 },
        ],
      },
      {
        user: sara._id,
        items: [{ product: iphone._id, quantity: 1 }],
      },
    ]);
    console.log(`${carts.length} carts created`);

    const orders = await Order.insertMany([
      {
        user: ahmed._id,
        items: [
          {
            product: iphone._id,
            name: iphone.name,
            price: iphone.price,
            quantity: 1,
          },
        ],
        totalPrice: iphone.price * 1,
        status: "completed",
      },
      {
        user: sara._id,
        items: [
          {
            product: macbook._id,
            name: macbook.name,
            price: macbook.price,
            quantity: 1,
          },
          {
            product: hub._id,
            name: hub.name,
            price: hub.price,
            quantity: 2,
          },
        ],
        totalPrice: macbook.price * 1 + hub.price * 2,
        status: "completed",
      },
    ]);
    console.log(`${orders.length} orders created`);

    console.log("\nSeed completed successfully!");
    console.log("\nTest login credentials:");
    console.log("  ahmed@test.com / 123456");
    console.log("  sara@test.com / 123456");
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  }
};

seedDatabase();
