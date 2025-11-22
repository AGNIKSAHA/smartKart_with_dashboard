const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// GET /api/products?search=&category=&page=1&limit=10&sort=price:asc
router.get("/", async (req, res) => {
  try {
    const { search = "", category, page = 1, limit = 12, sort } = req.query;
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const perPageRequested = Math.max(parseInt(limit, 10) || 12, 1);
    const MAX_LIMIT = 100;
    let perPage = Math.min(perPageRequested, MAX_LIMIT);

    const q = {};
    if (category) q.category = category;
    if (search) q.title = { $regex: search, $options: "i" };

    const total = await Product.countDocuments(q);
    if (total === 0)
      return res.json({
        products: [],
        total: 0,
        page: 1,
        pages: 1,
        perPage: 0,
      });

    if (total < perPage) perPage = total;

    const pages = Math.max(Math.ceil(total / perPage), 1);
    const currentPage = Math.min(pageNum, pages);
    const skip = (currentPage - 1) * perPage;

    let sortObj = { _id: -1 };
    if (sort && typeof sort === "string") {
      const [field, dir] = sort.split(":");
      if (field) sortObj = { [field]: dir === "asc" ? 1 : -1 };
    }

    const products = await Product.find(q)
      .sort(sortObj)
      .skip(skip)
      .limit(perPage)
      .lean();
    res.json({ products, total, page: currentPage, pages, perPage });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/products/:id
router.get("/:id", async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: "Not found" });
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/products (accepts JSON with image url)
router.post("/", async (req, res) => {
  try {
    const {
      title,
      price,
      description = "",
      category = "",
      image = "",
      inStock = true,
    } = req.body;
    if (!title || !price)
      return res.status(400).json({ message: "title and price required" });
    const product = new Product({
      title,
      price: Number(price),
      description,
      category,
      image,
      inStock,
    });
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
